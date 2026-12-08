import { NextResponse, type NextRequest } from 'next/server';
import bcrypt from 'bcryptjs';
import { prisma } from '@/lib/prisma';
import { loginSchema } from '@/lib/validation';
import { createSession, SESSION_COOKIE, SESSION_MAX_AGE } from '@/lib/session';

export async function POST(request: NextRequest) {
  const origin = request.headers.get('origin');
  if (origin && origin !== request.nextUrl.origin) {
    return NextResponse.json({ error: 'Invalid request origin.' }, { status: 403 });
  }

  let input: unknown;
  try {
    input = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON.' }, { status: 400 });
  }
  const parsed = loginSchema.safeParse(input);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? 'Invalid input.' }, { status: 400 });
  }

  try {
    // Password hashes stay in MongoDB; the cookie contains only signed identity data.
    const account = await prisma.user.findUnique({
      where: { email: parsed.data.email },
      select: { id: true, name: true, role: true, passwordHash: true },
    });
    if (!account || !(await bcrypt.compare(parsed.data.password, account.passwordHash))) {
      return NextResponse.json({ error: 'Incorrect email or password.' }, { status: 401 });
    }
    const user = { id: account.id, name: account.name, role: account.role };
    const response = NextResponse.json({ user });
    // JavaScript cannot read this cookie; browsers send it automatically on later requests.
    response.cookies.set(SESSION_COOKIE, await createSession(user), {
      httpOnly: true,
      secure: request.nextUrl.protocol === 'https:',
      sameSite: 'lax',
      path: '/',
      maxAge: SESSION_MAX_AGE,
    });
    return response;
  } catch {
    return NextResponse.json({ error: 'Unable to log in. Please try again.' }, { status: 500 });
  }
}
