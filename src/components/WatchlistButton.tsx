"use client";

import { Bookmark, Check } from "lucide-react";
import { useWatchlist } from "./WatchlistProvider";

interface WatchlistButtonProps {
  id: string;
  compact?: boolean;
  className?: string;
}

export default function WatchlistButton({ id, compact = false, className = "" }: WatchlistButtonProps) {
  const { ids, ready, toggle } = useWatchlist();
  const saved = ids.includes(id);
  return <button
    type="button"
    disabled={!ready}
    onClick={() => toggle(id)}
    aria-label={saved ? "Remove from watchlist" : "Add to watchlist"}
    aria-pressed={saved}
    title={saved ? "Remove from watchlist" : "Add to watchlist"}
    className={`inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 bg-[#141414]/90 text-[#f6f6f3] transition-colors hover:border-[#f1f1ef] hover:text-[#f1f1ef] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f1f1ef] ${compact ? "h-10 w-10" : "h-11 px-4 text-sm font-medium"} ${className}`}
  >
    {saved ? <Check size={17} aria-hidden /> : <Bookmark size={17} aria-hidden />}
    {!compact && <span>{ready && saved ? "In watchlist" : "Add to watchlist"}</span>}
  </button>;
}
