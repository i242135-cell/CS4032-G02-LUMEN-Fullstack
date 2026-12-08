import type { Metadata } from "next";
import MovieExplorer from "@/components/MovieExplorer";
import { getCatalog } from "@/lib/catalog";

export const metadata: Metadata = { title: "TV", description: "Find a series to stay with. Browse and filter LUMEN's curated TV picks." };
export default async function TVPage() {
  const shows = await getCatalog("TV");
  return <main className="w-full px-5 pt-14 sm:px-8 sm:pt-20 lg:px-12"><MovieExplorer items={shows} heading="TV series" description="Find your next series." /></main>;
}
