import type { Metadata } from "next";
import MovieExplorer from "@/components/MovieExplorer";
import { getCatalog } from "@/lib/catalog";

export const metadata: Metadata = { title: "Movies", description: "Search, filter and sort the LUMEN movie collection." };
export default async function MoviesPage() {
  const movies = await getCatalog("MOVIE");
  return <main className="w-full px-5 pt-14 sm:px-8 sm:pt-20 lg:px-12"><MovieExplorer items={movies} heading="Movies" description="Find a film for tonight." /></main>;
}
