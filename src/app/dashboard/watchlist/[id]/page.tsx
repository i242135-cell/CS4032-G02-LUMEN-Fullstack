import Link from 'next/link';
import { notFound } from 'next/navigation';
import { pageUser } from '@/lib/page-auth';
import { prisma } from '@/lib/prisma';
import { objectId } from '@/lib/validation';

export default async function SavedTitle({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await pageUser(`/dashboard/watchlist/${id}`);
  if (!objectId.safeParse(id).success) notFound();
  const item = await prisma.watchlistItem.findFirst({
    where: { id, userId: user.id },
    select: { status: true, mediaItem: { select: { title: true, synopsis: true } } }
  });
  if (!item) notFound();
  return <main className="mx-auto max-w-3xl px-5 py-16">
    <Link href="/watchlist" className="underline">Your watchlist</Link>
    <h1 className="my-6 text-4xl">{item.mediaItem.title}</h1>
    <p>{item.mediaItem.synopsis}</p>
    <p className="my-4">{item.status === 'WATCHED' ? 'Watched' : 'Plan to watch'}</p>
  </main>;
}
