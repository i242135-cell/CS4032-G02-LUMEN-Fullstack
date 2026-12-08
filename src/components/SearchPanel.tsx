"use client";

import Image from "next/image";
import Link from "next/link";
import { createPortal } from "react-dom";
import { useEffect, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import { type Movie, movieHref } from "@/lib/movies";

interface SearchPanelProps { onClose: () => void; catalog: Movie[] }

const popularIds = ["barbie", "dune-part-two", "interstellar", "little-women"];

export default function SearchPanel({ onClose, catalog }: SearchPanelProps) {
  const [query, setQuery] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const term = query.trim().toLowerCase();
  const results = term
    ? catalog.filter((item) => [item.title, item.director, ...item.genres].some((value) => value.toLowerCase().includes(term))).slice(0, 6)
    : popularIds.flatMap((id) => catalog.filter((item) => item.id === id));

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    input.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key !== "Tab" || !panel.current) return;
      const focusable = Array.from(panel.current.querySelectorAll<HTMLElement>('a, button, input'));
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => { document.body.style.overflow = previousOverflow; document.removeEventListener("keydown", onKeyDown); };
  }, [onClose]);

  return createPortal(<div className="fixed inset-0 z-[60] overflow-y-auto bg-black/80 px-4 pb-8 pt-16 sm:pt-24" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <div ref={panel} role="dialog" aria-modal="true" aria-label="Search films and series" className="mx-auto w-full max-w-2xl overflow-hidden rounded-xl border border-white/15 bg-[#111111] shadow-2xl">
      <div className="flex items-center gap-4 border-b border-white/15 px-5 py-4 sm:px-6">
        <Search size={21} strokeWidth={1.7} className="shrink-0 text-[#aaaaaa]" aria-hidden />
        <input ref={input} type="text" inputMode="search" role="searchbox" value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Search titles or genres" placeholder="Search films, series or genres" className="min-w-0 flex-1 bg-transparent text-base text-white outline-none placeholder:text-[#777777]" />
        <button type="button" onClick={onClose} aria-label="Close search" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[#aaaaaa] hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-white"><X size={20} strokeWidth={1.7} aria-hidden /></button>
      </div>
      <div className="px-2 pb-2 pt-4 sm:px-3">
        <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-[0.17em] text-[#858585] sm:px-4">{term ? "Results" : "Popular right now"}</p>
        {results.length ? results.map((item) => <Link key={item.id} href={`${movieHref(item)}?from=search`} onClick={onClose} className="flex items-center gap-4 rounded-lg px-3 py-2.5 transition-colors hover:bg-white/[0.06] focus-visible:bg-white/[0.06] focus-visible:outline-2 focus-visible:outline-white sm:px-4">
          <span className="relative h-14 w-10 shrink-0 overflow-hidden rounded bg-[#222222]"><Image src={item.poster} alt="" fill sizes="40px" className="object-cover" /></span>
          <span className="min-w-0 flex-1"><span className="block truncate text-sm font-medium text-white">{item.title}</span><span className="mt-1 block text-xs text-[#929292]">{item.year} · {item.kind === "tv" ? "Series" : "Film"}</span></span>
        </Link>) : <p className="px-3 pb-7 pt-4 text-sm text-[#a9a9a9] sm:px-4">No titles found. Try a different name or genre.</p>}
      </div>
      <div className="border-t border-white/10 px-5 py-4 sm:px-6"><Link href="/movies#explore" onClick={onClose} className="text-sm text-[#bdbdbd] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-white">Explore all movies</Link></div>
    </div>
  </div>, document.body);
}
