import { cookies } from 'next/headers';
import { SESSION_COOKIE, verifySession } from '@/lib/session';

export async function auth() {
  // Server Components read the custom cookie through Next.js request cookies.
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  const user = await verifySession(token);
  return user ? { user } : null;
}
