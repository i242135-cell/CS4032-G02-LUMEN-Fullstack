import { api } from '@/lib/services';
import { prisma } from '@/lib/prisma';
export function GET() {
  return api(() => prisma.genre.findMany({ select: { id: true, name: true }, orderBy: { name: 'asc' } }));
}
