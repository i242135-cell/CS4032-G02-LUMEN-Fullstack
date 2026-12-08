import Image from "next/image";
import { Star, Clock3 } from "lucide-react";
import type { Movie } from "@/lib/movies";
import { getCatalog } from "@/lib/catalog";
import Reviews from "./Reviews";
import MovieGrid from "./MovieGrid";
import SectionHeading from "./SectionHeading";
import CastStrip from "./CastStrip";
import ProviderList from "./ProviderList";
import WatchlistButton from "./WatchlistButton";
import TrailerButton from "./TrailerButton";
import DetailBackLink from "./DetailBackLink";

interface DetailPageProps { item: Movie }

export default async function DetailPage({ item }: DetailPageProps) {
  const collection = await getCatalog(item.kind === "tv" ? "TV" : "MOVIE");
  const similar = collection.filter((candidate) => candidate.id !== item.id).sort((a, b) => {
    const score = (candidate: Movie) => candidate.genres.filter((genre) => item.genres.includes(genre)).length * 2 + Number(candidate.mood === item.mood);
    return score(b) - score(a);
  }).slice(0, 6);
  const backHref = item.kind === "tv" ? "/tv" : "/movies";
  const backdrop = item.backdrop ?? item.poster;
  const hasWideBackdrop = item.id === "spider-verse" || item.id === "interstellar";

  return <main>
    <section className="relative isolate flex min-h-[620px] flex-col justify-between overflow-hidden bg-[#151515] sm:min-h-[690px]">
      <Image src={backdrop} alt="" fill priority sizes="100vw" className={`object-cover ${hasWideBackdrop ? "object-[68%_center] sm:object-center" : "object-[center_28%]"}`} />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/85 via-black/40 to-black/10" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[70%] bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
      <div className="relative px-5 pt-8 sm:px-8 sm:pt-10 lg:px-12">
        <DetailBackLink fallbackHref={backHref} fallbackLabel={`Back to ${item.kind === "tv" ? "TV" : "movies"}`} />
      </div>
      <div className="relative w-full px-5 pb-14 pt-28 sm:px-8 sm:pb-20 lg:px-12">
        <div className="max-w-3xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-white/75">{item.kind === "tv" ? "Series" : "Film"}</p>
          <h1 className="font-display text-[clamp(3rem,7vw,7.5rem)] leading-[0.96] tracking-[-0.065em] text-white">{item.title}</h1>
          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-white/85"><span>{item.year}</span><span className="h-1 w-1 rounded-full bg-white/70" /><span>{item.genres.join(" / ")}</span><span className="h-1 w-1 rounded-full bg-white/70" /><span className="inline-flex items-center gap-1.5"><Clock3 size={14} aria-hidden />{item.runtime}</span><span className="h-1 w-1 rounded-full bg-white/70" /><span className="inline-flex items-center gap-1.5"><Star size={14} fill="currentColor" aria-hidden />{item.rating.toFixed(1)}</span></div>
          <p className="mt-5 max-w-xl text-base leading-7 text-white/85">{item.overview}</p>
          <div className="mt-7 flex flex-wrap gap-3"><TrailerButton title={item.title} trailerId={item.trailerId} variant="primary" /><WatchlistButton id={item.id} /></div>
        </div>
      </div>
    </section>
    <div className="w-full px-5 pt-14 sm:px-8 lg:px-12">
      <div className="grid gap-12 lg:grid-cols-[1.3fr_0.7fr]">
        <section><SectionHeading title="Synopsis" /><p className="max-w-3xl text-base leading-8 text-[#b7b7b5]">{item.synopsis}</p><div className="mt-9 flex flex-wrap gap-x-12 gap-y-5 border-t border-white/10 pt-6 text-sm"><div><p className="text-[#929292]">Directed by</p><p className="mt-1 text-[#f6f6f3]">{item.director}</p></div><div><p className="text-[#929292]">Mood</p><p className="mt-1 text-[#f6f6f3]">{item.mood}</p></div></div></section>
        <section><SectionHeading title="Available on" /><ProviderList providers={item.providers} /><p className="mt-4 text-xs leading-5 text-[#929292]">Availability varies by region.</p></section>
      </div>
      <section className="mt-20"><SectionHeading title="Cast" /><CastStrip cast={item.cast} /></section>
      <Reviews mediaId={item.dbId!}/><section className="mt-20"><SectionHeading title="You might also like" href={backHref} linkLabel={item.kind === "tv" ? "Browse TV" : "Browse movies"} /><MovieGrid movies={similar} /></section>
    </div>
  </main>;
}
