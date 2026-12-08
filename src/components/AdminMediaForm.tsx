'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createMediaAction, updateMediaAction, deleteMediaAction } from '@/app/actions/mediaActions';
export default function AdminMediaForm({ initial, id, remove = false }: {
    initial?: Record<string, string | number | boolean>;
    id?: string;
    remove?: boolean;
}) { const router = useRouter(); const [error, setError] = useState(''), [busy, setBusy] = useState(false); const fields = ['slug', 'title', 'type', 'synopsis', 'overview', 'releaseYear', 'durationOrSeasons', 'rating', 'posterUrl', 'backdropUrl', 'trailerUrl', 'director', 'mood', 'providers', 'cast', 'genres']; return <form className="space-y-4" onSubmit={async (e) => { e.preventDefault(); if (remove && !window.confirm('Delete this title and its reviews and watchlist entries?'))
    return; setBusy(true); setError(''); const fd = new FormData(e.currentTarget); const data = { ...Object.fromEntries(fd), providers: String(fd.get('providers') ?? '').split(',').map(v => v.trim()).filter(Boolean), cast: String(fd.get('cast') ?? '').split(',').map(v => v.trim()).filter(Boolean), genres: String(fd.get('genres') ?? '').split(',').map(v => v.trim()).filter(Boolean), featured: fd.has('featured'), trending: fd.has('trending') }; try {
    const r = remove ? await deleteMediaAction(id!) : id ? await updateMediaAction(id, data) : await createMediaAction(data);
    if (r.ok) {
        router.push('/admin');
        router.refresh();
    }
    else
        setError(r.error);
}
catch {
    setError('Could not save changes.');
}
finally {
    setBusy(false);
} }}>{!remove && <>{fields.map(f => <label key={f} className="block text-sm">{f}{['type', 'mood'].includes(f) ? <select name={f} defaultValue={String(initial?.[f] ?? '')} className="mt-1 block w-full rounded bg-[#222] p-3">{(f === 'type' ? ['MOVIE', 'TV'] : ['Thoughtful', 'Thrilling', 'Comforting', 'Adventurous', 'Dreamlike']).map(v => <option key={v}>{v}</option>)}</select> : <input name={f} required={!['cast', 'providers'].includes(f)} defaultValue={String(initial?.[f] ?? '')} placeholder={['genres', 'cast', 'providers'].includes(f) ? 'Comma separated' : f === 'posterUrl' ? '/posters/barbie.webp' : f === 'backdropUrl' ? '/backdrops/interstellar-water.webp' : f === 'trailerUrl' ? 'https://www.youtube.com/watch?v=...' : undefined} className="mt-1 block w-full rounded border border-white/15 bg-[#141414] p-3"/>}</label>)}{['featured', 'trending'].map(f => <label key={f} className="mr-4"><input type="checkbox" name={f} defaultChecked={Boolean(initial?.[f])}/> {f}</label>)}</>}{error && <p role="alert" className="text-red-300">{error}</p>}<button disabled={busy} className="rounded bg-white px-3 py-2 text-sm text-black">{remove ? 'Delete' : id ? 'Save changes' : 'Create title'}</button></form>; }
