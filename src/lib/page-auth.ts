import { auth } from '@/auth';
import { prisma } from './prisma';
import { redirect } from 'next/navigation';
export async function pageUser(path: string, admin = false) { const session = await auth(); if (!session?.user.id)
    redirect('/login?callbackUrl=' + encodeURIComponent(path)); const user = await prisma.user.findUnique({ where: { id: session.user.id }, select: { id: true, role: true, name: true } }); if (!user)
    redirect('/login'); if (admin && user.role !== 'ADMIN')
    redirect('/403'); return user; }
