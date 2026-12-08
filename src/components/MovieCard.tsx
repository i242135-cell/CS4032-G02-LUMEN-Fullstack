import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import type { Movie } from "@/lib/movies";
import { movieHref } from "@/lib/movies";
import WatchlistButton from "./WatchlistButton";

interface MovieCardProps { movie: Movie; priority?: boolean }

export default function MovieCard({ movie, priority = false }: MovieCardProps) {
  return <article className="group min-w-0">
    <div className="relative aspect-[2/3] overflow-hidden rounded-[10px] bg-[#242424]">
      <Link href={movieHref(movie)} aria-label={`View details for ${movie.title}`} className="absolute inset-0 z-10 focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[#f1f1ef]">
        <Image src={movie.poster} alt={`${movie.title} artwork`} fill sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 17vw" priority={priority} className="object-cover transition-transform duration-500 group-hover:scale-[1.035] group-focus-within:scale-[1.035] motion-reduce:transition-none" />
        <span className="sr-only">Read about {movie.title}</span>
      </Link>
      <div className="pointer-events-none absolute inset-0 z-20 flex flex-col justify-end bg-gradient-to-t from-[#090909] via-[#090909]/80 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100 motion-reduce:transition-none">
        <p className="line-clamp-3 text-sm leading-5 text-[#f6f6f3]">{movie.overview}</p>
        <span className="mt-3 text-xs font-semibold uppercase tracking-wider text-[#f1f1ef]">View details</span>
      </div>
      <div className="absolute right-2 top-2 z-30 opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100"><WatchlistButton id={movie.id} compact className="pointer-events-auto" /></div>
    </div>
    <div className="pt-3"><Link href={movieHref(movie)} className="line-clamp-1 text-[15px] font-medium text-[#f6f6f3] transition-colors hover:text-[#f1f1ef] focus-visible:outline-2 focus-visible:outline-[#f1f1ef]">{movie.title}</Link><div className="mt-1 flex items-center justify-between text-[13px] text-[#aaa9a7]"><span>{movie.year}</span><span className="flex items-center gap-1 text-[#f1f1ef]"><Star size={12} fill="currentColor" aria-hidden />{movie.rating.toFixed(1)}</span></div></div>
  </article>;
}
