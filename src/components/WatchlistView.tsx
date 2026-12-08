'use client';
import { useWatchlist } from './WatchlistProvider';
import Link from 'next/link';
import MovieCard from './MovieCard';
import EmptyState from './EmptyState';
export default function WatchlistView() { const { entries, catalog, ready, update } = useWatchlist(); if (!ready)
    return <p>Loading watchlist…</p>; return entries.length ? <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">{entries.map(e => { const movie = catalog.find(m => m.id === e.mediaItem.slug); return movie ? <div key={e.id}><MovieCard movie={movie}/><Link className="underline" href={`/dashboard/watchlist/${e.id}`}>Saved entry details</Link><select aria-label={`Status for ${movie.title}`} className="mt-3 w-full rounded border border-white/20 bg-[#141414] p-2" value={e.status} onChange={ev => update(e.id, ev.target.value as typeof e.status)}><option value="PLAN_TO_WATCH">Plan to watch</option><option value="WATCHED">Watched</option></select></div> : null; })}</div> : <EmptyState title="Your saved films" description="Nothing saved yet." actionHref="/movies" actionLabel="Explore movies"/>; }
