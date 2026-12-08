"use client";

import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

interface HorizontalRailProps {
  title: string;
  href: string;
  linkLabel: string;
  children: React.ReactNode;
}

export default function HorizontalRail({ title, href, linkLabel, children }: HorizontalRailProps) {
  const rail = useRef<HTMLDivElement>(null);
  const [canPrevious, setCanPrevious] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const updateControls = useCallback(() => {
    const element = rail.current;
    if (!element) return;
    setCanPrevious(element.scrollLeft > 8);
    setCanNext(element.scrollLeft + element.clientWidth < element.scrollWidth - 8);
  }, []);

  useEffect(() => {
    const element = rail.current;
    if (!element) return;
    const observer = new ResizeObserver(updateControls);
    observer.observe(element);
    updateControls();
    return () => observer.disconnect();
  }, [updateControls]);

  const move = (direction: -1 | 1) => {
    const element = rail.current;
    if (!element) return;
    element.scrollBy({
      left: direction * Math.max(250, element.clientWidth * 0.78),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  };

  return <section aria-label={title}>
    <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
      <h2 className="font-display text-2xl tracking-tight text-white sm:text-3xl">{title}</h2>
      <div className="flex items-center gap-3 sm:gap-5">
        <Link href={href} className="hidden text-sm text-[#b8b8b8] underline decoration-white/30 underline-offset-8 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-white sm:inline-block">{linkLabel}</Link>
        <div className="flex gap-1" aria-label={`${title} controls`}>
          <button type="button" onClick={() => move(-1)} disabled={!canPrevious} aria-label={`Previous ${title} titles`} className="inline-flex h-10 w-10 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white disabled:cursor-default disabled:text-[#565656]"><ChevronLeft size={24} strokeWidth={1.5} aria-hidden /></button>
          <button type="button" onClick={() => move(1)} disabled={!canNext} aria-label={`Next ${title} titles`} className="inline-flex h-10 w-10 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white disabled:cursor-default disabled:text-[#565656]"><ChevronRight size={24} strokeWidth={1.5} aria-hidden /></button>
        </div>
      </div>
    </div>
    <div ref={rail} onScroll={updateControls} tabIndex={0} role="region" aria-label={`${title} horizontal movie list`} onKeyDown={(event) => { if (event.key === "ArrowRight") { event.preventDefault(); move(1); } else if (event.key === "ArrowLeft") { event.preventDefault(); move(-1); } }} className="movie-rail flex snap-x snap-mandatory gap-4 overflow-x-auto outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white sm:gap-5">
      {children}
    </div>
    <Link href={href} className="mt-2 inline-block text-sm text-[#b8b8b8] underline decoration-white/30 underline-offset-8 hover:text-white sm:hidden">{linkLabel}</Link>
  </section>;
}
