import { pageUser } from '@/lib/page-auth';
import { prisma } from '@/lib/prisma';
import { mediaSelect } from '@/lib/catalog';
import AdminMediaForm from '@/components/AdminMediaForm';
import { notFound } from 'next/navigation';
export default async function Page({ params }: {
    params: Promise<{
        id: string;
    }>;
}) { const { id } = await params; await pageUser(`/admin/media/${id}/edit`, true); if (!/^[a-f0-9]{24}$/i.test(id))
    notFound(); const m = await prisma.mediaItem.findUnique({ where: { id }, select: mediaSelect }); if (!m)
    notFound(); const { genres, cast, providers, createdAt, ...fields } = m; void createdAt; return <main className="mx-auto max-w-2xl p-8"><h1 className="mb-8 text-3xl">Edit {m.title}</h1><AdminMediaForm id={id} initial={{ ...fields, genres: genres.map(g => g.name).join(', '), cast: cast.map(c => c.name).join(', '), providers: providers.join(', ') }}/></main>; }
