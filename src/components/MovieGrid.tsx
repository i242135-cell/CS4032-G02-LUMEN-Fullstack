import type { Movie } from "@/lib/movies";
import MovieCard from "./MovieCard";
interface MovieGridProps { movies: Movie[]; priorityCount?: number }
export default function MovieGrid({ movies, priorityCount = 0 }: MovieGridProps) {
  return <div className="grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-5 xl:grid-cols-6">{movies.map((movie, index) => <MovieCard key={movie.id} movie={movie} priority={index < priorityCount} />)}</div>;
}
