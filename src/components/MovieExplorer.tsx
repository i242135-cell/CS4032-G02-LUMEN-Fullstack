"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import type { Movie, Mood } from "@/lib/movies";
import MovieGrid from "./MovieGrid";
import EmptyState from "./EmptyState";

interface MovieExplorerProps { items: Movie[]; heading?: string; description?: string }
const moods: Mood[] = ["Thoughtful", "Thrilling", "Comforting", "Adventurous", "Dreamlike"];
const selectClass = "h-11 w-full appearance-none rounded-lg border border-white/15 bg-[#1c1c1c] px-3 pr-8 text-sm text-[#f6f6f3] outline-none transition-colors hover:border-white/30 focus:border-[#f1f1ef] focus-visible:ring-2 focus-visible:ring-[#f1f1ef]/50";

export default function MovieExplorer({ items, heading = "Movies", description }: MovieExplorerProps) {
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("");
  const [year, setYear] = useState("");
  const [rating, setRating] = useState("");
  const [mood, setMood] = useState("");
  const [sort, setSort] = useState("curated");
  const genres = useMemo(() => Array.from(new Set(items.flatMap((item) => item.genres))).sort(), [items]);
  const years = useMemo(() => Array.from(new Set(items.map((item) => item.year))).sort((a,b) => b-a), [items]);
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = items.filter((item) =>
      (!q || [item.title, item.overview, item.director, ...item.cast, ...item.genres].join(" ").toLowerCase().includes(q)) &&
      (!genre || item.genres.includes(genre)) &&
      (!year || String(item.year) === year) &&
      (!rating || item.rating >= Number(rating)) &&
      (!mood || item.mood === mood)
    );
    return sort === "rating" ? [...filtered].sort((a,b) => b.rating-a.rating) : sort === "newest" ? [...filtered].sort((a,b) => b.year-a.year) : sort === "title" ? [...filtered].sort((a,b) => a.title.localeCompare(b.title)) : filtered;
  }, [items, query, genre, year, rating, mood, sort]);
  const active = [
    ...(query ? [{ label: `Search: ${query}`, clear: () => setQuery("") }] : []),
    ...(genre ? [{ label: genre, clear: () => setGenre("") }] : []),
    ...(year ? [{ label: year, clear: () => setYear("") }] : []),
    ...(rating ? [{ label: `${rating}+ rating`, clear: () => setRating("") }] : []),
    ...(mood ? [{ label: mood, clear: () => setMood("") }] : []),
  ];
  const clearAll = () => { setQuery(""); setGenre(""); setYear(""); setRating(""); setMood(""); };

  return <section id="explore" aria-labelledby="explore-title" className="scroll-mt-24">
    <div className="mb-7"><h1 id="explore-title" className="font-display text-3xl tracking-tight sm:text-4xl">{heading}</h1>{description && <p className="mt-2 text-sm leading-6 text-[#a9a9a9]">{description}</p>}</div>
    <div className="rounded-xl border border-white/10 bg-[#141414] p-4 sm:p-5">
      <div className="relative"><Search size={19} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#929292]" aria-hidden /><input aria-label="Search titles, cast and genres" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search titles, cast, genres..." className="h-12 w-full rounded-lg border border-white/15 bg-[#090909] pl-12 pr-4 text-sm text-[#f6f6f3] placeholder:text-[#777777] outline-none transition-colors focus:border-[#f1f1ef] focus-visible:ring-2 focus-visible:ring-[#f1f1ef]/50" /></div>
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        <label className="relative"><span className="mb-1.5 block text-xs font-medium text-[#a9a9a9]">Genre</span><select value={genre} onChange={(e) => setGenre(e.target.value)} className={selectClass}><option value="">All genres</option>{genres.map((value) => <option key={value} value={value}>{value}</option>)}</select><span className="pointer-events-none absolute bottom-[17px] right-3 h-1.5 w-1.5 rotate-45 border-b border-r border-[#a9a9a9]" /></label>
        <label className="relative"><span className="mb-1.5 block text-xs font-medium text-[#a9a9a9]">Year</span><select value={year} onChange={(e) => setYear(e.target.value)} className={selectClass}><option value="">Any year</option>{years.map((value) => <option key={value} value={value}>{value}</option>)}</select><span className="pointer-events-none absolute bottom-[17px] right-3 h-1.5 w-1.5 rotate-45 border-b border-r border-[#a9a9a9]" /></label>
        <label className="relative"><span className="mb-1.5 block text-xs font-medium text-[#a9a9a9]">Rating</span><select value={rating} onChange={(e) => setRating(e.target.value)} className={selectClass}><option value="">Any rating</option><option value="8.5">8.5 and above</option><option value="8">8.0 and above</option><option value="7.5">7.5 and above</option></select><span className="pointer-events-none absolute bottom-[17px] right-3 h-1.5 w-1.5 rotate-45 border-b border-r border-[#a9a9a9]" /></label>
        <label className="relative"><span className="mb-1.5 block text-xs font-medium text-[#a9a9a9]">Mood</span><select value={mood} onChange={(e) => setMood(e.target.value)} className={selectClass}><option value="">Any mood</option>{moods.map((value) => <option key={value} value={value}>{value}</option>)}</select><span className="pointer-events-none absolute bottom-[17px] right-3 h-1.5 w-1.5 rotate-45 border-b border-r border-[#a9a9a9]" /></label>
        <label className="relative col-span-2 sm:col-span-1"><span className="mb-1.5 block text-xs font-medium text-[#a9a9a9]">Sort by</span><select value={sort} onChange={(e) => setSort(e.target.value)} className={selectClass}><option value="curated">Our picks</option><option value="rating">Highest rated</option><option value="newest">Newest first</option><option value="title">Title A–Z</option></select><span className="pointer-events-none absolute bottom-[17px] right-3 h-1.5 w-1.5 rotate-45 border-b border-r border-[#a9a9a9]" /></label>
      </div>
      {active.length > 0 && <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/10 pt-4"><SlidersHorizontal size={15} className="mr-1 text-[#a9a9a9]" aria-hidden />{active.map((filter) => <button type="button" key={filter.label} onClick={filter.clear} className="inline-flex items-center gap-1.5 rounded-full border border-[#f1f1ef]/40 bg-[#f1f1ef]/10 px-3 py-1.5 text-xs text-[#e7e7e5] hover:bg-[#f1f1ef]/20 focus-visible:outline-2 focus-visible:outline-[#f1f1ef]">{filter.label}<X size={12} aria-hidden /></button>)}<button type="button" onClick={clearAll} className="ml-1 text-xs text-[#a9a9a9] underline underline-offset-4 hover:text-white">Clear all</button></div>}
    </div>
    <div className="mb-6 mt-9 flex items-center justify-between"><h2 className="font-display text-2xl">Results</h2><p role="status" aria-live="polite" className="text-sm text-[#a9a9a9]">{results.length} {results.length === 1 ? "title" : "titles"}</p></div>
    {results.length > 0 ? <MovieGrid movies={results} /> : <EmptyState title="No films found" description="Try a different title, mood or filter combination. There are more stories waiting to be discovered." />}
  </section>;
}
