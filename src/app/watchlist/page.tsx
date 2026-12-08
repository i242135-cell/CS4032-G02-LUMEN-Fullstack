import { pageUser } from "@/lib/page-auth";
import type { Metadata } from "next";
import WatchlistView from "@/components/WatchlistView";

export const metadata: Metadata = { title: "Watchlist", description: "Your personal collection of films and series to watch next." };
export default async function WatchlistPage() {
  await pageUser("/watchlist");
  return <main className="w-full px-5 pt-14 sm:px-8 sm:pt-20 lg:px-12"><h1 className="font-display text-4xl sm:text-5xl">Your watchlist</h1><p className="mb-10 mt-4 max-w-2xl leading-7 text-[#a9a9a9]">Saved films and series, all in one place.</p><WatchlistView /></main>;
}
