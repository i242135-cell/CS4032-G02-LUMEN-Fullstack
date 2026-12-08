import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import bcrypt from 'bcryptjs';
import { prisma } from '@/lib/prisma';
import { loginSchema } from '@/lib/validation';
export const { handlers, auth, signIn, signOut } = NextAuth({
    session: { strategy: 'jwt' }, pages: { signIn: '/login' },
    providers: [Credentials({ credentials: { email: {}, password: {} }, async authorize(input) {
                const parsed = loginSchema.safeParse(input);
                if (!parsed.success)
                    return null;
                const user = await prisma.user.findUnique({ where: { email: parsed.data.email }, select: { id: true, name: true, email: true, role: true, passwordHash: true } });
                if (!user || !(await bcrypt.compare(parsed.data.password, user.passwordHash)))
                    return null;
                return { id: user.id, name: user.name, email: user.email, role: user.role };
            } })],
    callbacks: { jwt({ token, user }) { if (user) {
            token.id = user.id;
            token.role = user.role;
        } return token; }, session({ session, token }) { session.user.id = token.id as string; session.user.role = token.role as 'USER' | 'ADMIN'; return session; } }
});
