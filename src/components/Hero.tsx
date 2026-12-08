import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import type { Movie } from "@/lib/movies";
import { movieHref } from "@/lib/movies";
import TrailerButton from "./TrailerButton";

interface HeroProps { movie: Movie }

export default function Hero({ movie }: HeroProps) {
  return <section className="relative isolate flex min-h-[620px] w-full items-end overflow-hidden bg-black sm:min-h-[700px]">
    <Image src={movie.backdrop ?? movie.poster} alt="" fill priority sizes="100vw" className="object-cover object-[74%_center] sm:object-center" />
    <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/80 via-black/25 to-transparent" />
    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-black/90 via-black/35 to-transparent" />
    <div className="relative w-full px-5 pb-14 pt-36 sm:px-8 sm:pb-20 lg:px-12">
      <div className="max-w-2xl">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-white/80">Featured film</p>
        <h1 className="font-display text-[clamp(3.3rem,8vw,8rem)] leading-[0.92] tracking-[-0.075em] text-white">{movie.title}</h1>
        <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-white/80"><span>{movie.year}</span><span className="h-1 w-1 rounded-full bg-white/70" /><span>{movie.genres.join(" / ")}</span><span className="h-1 w-1 rounded-full bg-white/70" /><span className="inline-flex items-center gap-1.5"><Star size={14} fill="currentColor" aria-hidden />{movie.rating.toFixed(1)}</span></div>
        <p className="mt-5 max-w-lg text-base leading-7 text-white/85">{movie.overview}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href={movieHref(movie)} className="inline-flex h-12 items-center justify-center rounded-md bg-white px-6 text-sm font-semibold text-black transition-colors hover:bg-[#e7e7e5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">View details</Link>
          <TrailerButton title={movie.title} trailerId={movie.trailerId} />
        </div>
      </div>
    </div>
  </section>;
}
