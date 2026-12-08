'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createReviewAction, deleteReviewAction } from '@/app/actions/reviewActions';
export default function ReviewForm({ mediaId, deleteId }: {
    mediaId?: string;
    deleteId?: string;
}) { const [error, setError] = useState(''), [busy, setBusy] = useState(false); const router = useRouter(); return <form className="space-y-3" onSubmit={async (e) => { e.preventDefault(); const form = e.currentTarget; const d = new FormData(form); setBusy(true); setError(''); try {
    const r = deleteId ? await deleteReviewAction(deleteId) : await createReviewAction({ mediaItemId: mediaId, rating: d.get('rating'), comment: d.get('comment') });
    if (r.ok) {
        form.reset();
        router.refresh();
    }
    else
        setError(r.error);
}
catch {
    setError('Unable to save review.');
}
finally {
    setBusy(false);
} }}>{!deleteId && <><label className="block">Rating <select name="rating" className="bg-[#222] p-2">{[5, 4, 3, 2, 1].map(n => <option key={n}>{n}</option>)}</select></label><textarea required name="comment" minLength={2} maxLength={2000} placeholder="Your review" className="block w-full rounded border border-white/20 bg-[#141414] p-3"/></>}{error && <p role="alert">{error}</p>}<button disabled={busy} className="rounded bg-white px-4 py-2 text-black">{deleteId ? 'Delete review' : 'Post review'}</button></form>; }
