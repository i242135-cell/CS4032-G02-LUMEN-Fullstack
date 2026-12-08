import { NextResponse, type NextRequest } from 'next/server';
import { SESSION_COOKIE, verifySession } from '@/lib/session';

export async function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;
  // Verify the cookie before redirecting protected pages or guest-only pages.
  const user = await verifySession(request.cookies.get(SESSION_COOKIE)?.value);
  const guestPage = path === '/login' || path === '/register';

  if (!user && !guestPage) {
    const url = new URL('/login', request.url);
    url.searchParams.set('callbackUrl', path + request.nextUrl.search);
    return NextResponse.redirect(url);
  }
  if (user && guestPage) {
    return NextResponse.redirect(new URL(user.role === 'ADMIN' ? '/admin' : '/watchlist', request.url));
  }
  if (path.startsWith('/admin') && user?.role !== 'ADMIN') {
    return NextResponse.redirect(new URL('/403', request.url));
  }
  return NextResponse.next();
}
export const config = { matcher: ['/watchlist/:path*', '/dashboard/:path*', '/admin/:path*', '/login', '/register'] };
