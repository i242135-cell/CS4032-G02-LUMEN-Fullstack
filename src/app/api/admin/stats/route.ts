import { api, requireUser } from '@/lib/services';
import { prisma } from '@/lib/prisma';
export function GET() {
  return api(async () => {
    await requireUser(true);
    const [titles, accounts] = await Promise.all([prisma.mediaItem.count(), prisma.user.count()]);
    return { titles, accounts };
  });
}
