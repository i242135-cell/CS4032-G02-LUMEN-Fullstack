import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "./globals.css";
import { auth } from "@/auth";
import { getCatalog } from "@/lib/catalog";
import { prisma } from "@/lib/prisma";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { WatchlistProvider } from "@/components/WatchlistProvider";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: { default: "LUMEN — Watch something great", template: "%s | LUMEN" },
  description: "An editorial movie discovery journal. Find your next film, explore thoughtful picks and save a watchlist.",
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const session = await auth();
  const catalog = await getCatalog();
  const initialEntries = session?.user?.id ? await prisma.watchlistItem.findMany({ where: { userId: session.user.id }, select: { id: true, status: true, mediaItem: { select: { slug: true } } }, orderBy: { addedAt: "desc" } }) : [];
  return <html lang="en"><body><WatchlistProvider initialEntries={initialEntries} key={session?.user?.id ?? "guest"} userId={session?.user?.id} catalog={catalog}><Navbar user={session?.user} catalog={catalog} /><div className="min-h-screen">{children}</div><Footer /></WatchlistProvider></body></html>;
}
