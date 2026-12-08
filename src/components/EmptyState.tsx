import Link from "next/link";
import { SearchX } from "lucide-react";
interface EmptyStateProps { title: string; description: string; actionHref?: string; actionLabel?: string }
export default function EmptyState({ title, description, actionHref, actionLabel }: EmptyStateProps) {
  return <div className="flex min-h-72 flex-col items-center justify-center rounded-xl border border-white/10 bg-[#141414] px-6 py-12 text-center"><SearchX size={30} className="mb-5 text-[#f1f1ef]" aria-hidden /><h3 className="font-display text-2xl">{title}</h3><p className="mt-2 max-w-sm text-sm leading-6 text-[#a9a9a9]">{description}</p>{actionHref && <Link href={actionHref} className="mt-6 rounded-lg bg-[#f1f1ef] px-5 py-3 text-sm font-semibold text-[#121212] hover:bg-[#e7e7e5]">{actionLabel}</Link>}</div>;
}
