"use client";

import { useEffect, useRef, useState } from "react";
import { Play, X } from "lucide-react";

interface TrailerButtonProps { title: string; trailerId: string; variant?: "primary" | "outline" }

export default function TrailerButton({ title, trailerId, variant = "outline" }: TrailerButtonProps) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const triggerNode = trigger.current;
    const previousOverflow = document.body.style.overflow;
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = previousOverflow; triggerNode?.focus(); };
  }, [open]);
  const classes = `inline-flex h-12 items-center justify-center gap-2 rounded-lg px-5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f1f1ef] ${variant === "primary" ? "bg-[#f0f0ed] text-[#121212] hover:bg-[#f3f3f1]" : "border border-white/30 bg-[#141414] text-[#f6f6f3] hover:border-[#f1f1ef] hover:text-[#f3f3f1]"}`;
  return <><button ref={trigger} type="button" className={classes} onClick={() => setOpen(true)}><Play size={16} fill="currentColor" aria-hidden />Watch trailer</button>
    {open && <div role="dialog" aria-modal="true" aria-label={`${title} trailer`} className="fixed inset-0 z-50 flex items-center justify-center bg-[#050505]/95 p-4" onMouseDown={(event) => { if (event.target === event.currentTarget) setOpen(false); }}>
      <div className="w-full max-w-5xl"><div className="mb-3 flex items-center justify-between"><h2 className="font-display text-xl">{title} — official trailer</h2><button type="button" onClick={() => setOpen(false)} autoFocus aria-label="Close trailer" className="rounded-lg p-2 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-[#f1f1ef]"><X size={22} /></button></div><div className="aspect-video overflow-hidden rounded-xl border border-white/15 bg-black"><iframe className="h-full w-full" src={`https://www.youtube-nocookie.com/embed/${trailerId}?autoplay=1`} title={`${title} official trailer`} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /></div><a href={`https://www.youtube.com/watch?v=${trailerId}`} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-xs text-[#f1f1ef] underline underline-offset-4">Open trailer on YouTube</a></div>
    </div>}
  </>;
}
