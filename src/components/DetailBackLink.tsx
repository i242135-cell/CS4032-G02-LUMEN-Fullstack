"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";

interface DetailBackLinkProps { fallbackHref: string; fallbackLabel: string }

const className = "inline-flex items-center gap-2 text-sm text-white/80 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

export default function DetailBackLink({ fallbackHref, fallbackLabel }: DetailBackLinkProps) {
  const router = useRouter();
  const fromSearch = useSearchParams().get("from") === "search";
  if (fromSearch) return <button type="button" onClick={() => window.history.length > 2 ? router.back() : router.push(fallbackHref)} className={className}><ArrowLeft size={16} aria-hidden />Back</button>;
  return <Link href={fallbackHref} className={className}><ArrowLeft size={16} aria-hidden />{fallbackLabel}</Link>;
}
