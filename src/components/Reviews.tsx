import { auth } from '@/auth';
import { getReviews } from '@/lib/services';
import ReviewForm from './ReviewForm';
import Link from 'next/link';
export default async function Reviews({ mediaId }: {
    mediaId: string;
}) { const [session, reviews] = await Promise.all([auth(), getReviews(mediaId)]); return <section className="mt-20 space-y-5"><h2 className="font-display text-3xl">Community reviews</h2>{session?.user ? <ReviewForm mediaId={mediaId}/> : <Link href="/login" className="underline">Log in to write a review</Link>}{reviews.map(r => <article key={r.id} className="rounded-xl border border-white/10 p-5"><p className="font-semibold">{r.user.name} · {r.rating}/5</p><p className="mt-2 text-[#b7b7b5]">{r.comment}</p>{(session?.user.id === r.userId || session?.user.role === 'ADMIN') && <ReviewForm deleteId={r.id}/>}</article>)}{!reviews.length && <p>No reviews yet.</p>}</section>; }
