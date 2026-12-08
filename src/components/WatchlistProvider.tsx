'use client';
import { createContext, useContext, useState, useCallback } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { toggleWatchlistAction, updateWatchlistStatusAction } from '@/app/actions/watchlistActions';
import type { Movie } from '@/lib/movies';
type Entry = {
    id: string;
    status: 'PLAN_TO_WATCH' | 'WATCHED';
    mediaItem: {
        slug: string;
    };
};
interface Context {
    ids: string[];
    ready: boolean;
    toggle: (id: string) => void;
    entries: Entry[];
    catalog: Movie[];
    update: (id: string, status: Entry['status']) => void;
    error: string;
}
const WatchlistContext = createContext<Context | null>(null);
export function WatchlistProvider({ children, userId, catalog, initialEntries }: {
    initialEntries: Entry[];
    children: React.ReactNode;
    userId?: string;
    catalog: Movie[];
}) {
    const [entries, setEntries] = useState<Entry[]>(initialEntries), [ready, setReady] = useState(true), [error, setError] = useState('');
    const router = useRouter(), pathname = usePathname();
    const refresh = useCallback(async () => { if (!userId) return;
    try {
        const res = await fetch('/api/watchlist', { cache: 'no-store' });
        if (!res.ok)
            throw Error();
        setEntries(await res.json());
    }
    catch {
        setError('Could not load watchlist.');
    }
    finally {
        setReady(true);
    } }, [userId]);

    async function toggle(id: string) { if (!userId) {
        router.push('/login?callbackUrl=' + encodeURIComponent(pathname));
        return;
    } setReady(false); setError(''); try {
        const r = await toggleWatchlistAction({ mediaItemId: id });
        if (!r.ok)
            setError(r.error);
        await refresh();
    }
    catch {
        setError('Could not save title.');
        setReady(true);
    } }
    async function update(id: string, status: Entry['status']) { try {
        const r = await updateWatchlistStatusAction(id, { status });
        if (!r.ok)
            setError(r.error);
        await refresh();
    }
    catch {
        setError('Could not update status.');
    } }
    return <WatchlistContext.Provider value={{ ids: entries.map(e => e.mediaItem.slug), ready, toggle, entries, catalog, update, error }}>{error && <p role="alert" className="px-5 py-2 text-red-300">{error}</p>}{children}</WatchlistContext.Provider>;
}
export function useWatchlist() { const c = useContext(WatchlistContext); if (!c)
    throw Error('Missing provider'); return c; }
