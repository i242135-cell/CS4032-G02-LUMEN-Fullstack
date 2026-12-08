import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = { title: "About", description: "A simpler way to discover films with LUMEN." };

export default function AboutPage() {
  return <main className="w-full px-5 pt-16 sm:px-8 sm:pt-24 lg:px-12">
    <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="max-w-2xl">
        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#a9a9a9]">ABOUT LUMEN</p>
        <h1 className="font-display text-5xl leading-[1.04] tracking-tight sm:text-7xl">Great films. Less searching.</h1>
        <p className="mt-7 max-w-lg text-base leading-8 text-[#b7b7b5]">LUMEN is a simple place to discover films, find what fits your mood, and keep a watchlist for later.</p>
        <Link href="/movies" className="mt-8 inline-flex rounded-md bg-white px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-[#e7e7e5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Explore films</Link>
      </div>
      <div className="grid grid-cols-3 gap-3">
        {["/posters/moonlight.webp","/posters/poor-things.webp","/posters/spider-verse.webp"].map((src, index) => <div key={src} className={`relative aspect-[2/3] overflow-hidden rounded-lg bg-[#242424] ${index === 1 ? "mt-8" : ""}`}><Image src={src} alt={["Moonlight film artwork","Poor Things film artwork","Spider-Verse film artwork"][index]} fill sizes="(max-width: 1024px) 33vw, 18vw" className="object-cover" /></div>)}
      </div>
    </div>
  </main>;
}
