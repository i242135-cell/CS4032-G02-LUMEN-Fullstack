import Link from "next/link";
interface SectionHeadingProps { eyebrow?: string; title: string; description?: string; href?: string; linkLabel?: string }
export default function SectionHeading({ eyebrow, title, description, href, linkLabel = "View all" }: SectionHeadingProps) {
  return <div className="mb-7 flex flex-col justify-between gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-end">
    <div>{eyebrow && <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#a9a9a9]">{eyebrow}</p>}<h2 className="font-display text-3xl tracking-tight text-[#f6f6f3] sm:text-4xl">{title}</h2>{description && <p className="mt-2 max-w-xl text-sm leading-6 text-[#a9a9a9]">{description}</p>}</div>
    {href && <Link href={href} className="w-fit text-sm font-medium text-[#f1f1ef] underline decoration-[#f1f1ef]/50 underline-offset-8 transition-colors hover:text-[#f6f6f3] focus-visible:outline-2 focus-visible:outline-[#f1f1ef]">{linkLabel}</Link>}
  </div>;
}
