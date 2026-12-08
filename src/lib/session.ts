export const SESSION_COOKIE = 'lumen_session';
export const SESSION_MAX_AGE = 60 * 60 * 24 * 7;

export type SessionUser = {
  id: string;
  name: string;
  role: 'USER' | 'ADMIN';
};

type SessionPayload = SessionUser & { expiresAt: number; version: 1 };

// The server secret signs each cookie so clients cannot change the user ID or role.
async function sessionKey() {
  const secret = process.env.AUTH_SECRET;
  if (!secret || secret.length < 32) throw new Error('AUTH_SECRET must be at least 32 characters.');
  return crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign', 'verify'],
  );
}

export async function createSession(user: SessionUser) {
  const payload: SessionPayload = {
    ...user,
    expiresAt: Date.now() + SESSION_MAX_AGE * 1000,
    version: 1,
  };
  const body = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const signature = await crypto.subtle.sign('HMAC', await sessionKey(), new TextEncoder().encode(body));
  return `v1.${body}.${Buffer.from(signature).toString('base64url')}`;
}

export async function verifySession(token: string | undefined): Promise<SessionUser | null> {
  if (!token) return null;
  const parts = token.split('.');
  if (parts.length !== 3 || parts[0] !== 'v1') return null;
  try {
    const [, body, signed] = parts;
    // Reject changed or expired cookies before trusting any field in the payload.
    const valid = await crypto.subtle.verify(
      'HMAC',
      await sessionKey(),
      Buffer.from(signed, 'base64url'),
      new TextEncoder().encode(body),
    );
    if (!valid) return null;
    const payload: SessionPayload = JSON.parse(Buffer.from(body, 'base64url').toString('utf8'));
    if (payload.version !== 1 || !Number.isSafeInteger(payload.expiresAt) || payload.expiresAt <= Date.now()) return null;
    if (!/^[a-f0-9]{24}$/i.test(payload.id) || typeof payload.name !== 'string' || !['USER', 'ADMIN'].includes(payload.role)) return null;
    return { id: payload.id, name: payload.name, role: payload.role };
  } catch {
    return null;
  }
}
