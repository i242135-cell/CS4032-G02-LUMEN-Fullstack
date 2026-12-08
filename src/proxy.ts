import { auth } from '@/auth';
import { NextResponse } from 'next/server';
export const proxy = auth(req => { const p = req.nextUrl.pathname; const user = req.auth?.user; const login = p === '/login' || p === '/register'; if (!user && !login) {
    const u = new URL('/login', req.url);
    u.searchParams.set('callbackUrl', p + req.nextUrl.search);
    return NextResponse.redirect(u);
} if (user && login)
    return NextResponse.redirect(new URL(user.role === 'ADMIN' ? '/admin' : '/watchlist', req.url)); if (p.startsWith('/admin') && user?.role !== 'ADMIN')
    return NextResponse.redirect(new URL('/403', req.url)); return NextResponse.next(); });
export const config = { matcher: ['/watchlist/:path*', '/dashboard/:path*', '/admin/:path*', '/login', '/register'] };
