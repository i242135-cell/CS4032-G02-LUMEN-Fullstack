import Link from "next/link";

interface FooterProps { tagline?: string }

export default function Footer({ tagline = "Discover something worth watching." }: FooterProps) {
  return <footer className="mt-20 border-t border-white/10 bg-[#090909]">
    <div className="flex flex-col justify-between gap-10 px-5 py-12 sm:px-8 md:flex-row md:items-start lg:px-12">
      <div><Link href="/" className="font-display text-[23px] font-extrabold tracking-[-0.075em] text-white focus-visible:outline-2 focus-visible:outline-white">LUMEN</Link><p className="mt-3 text-sm text-[#999999]">{tagline}</p><p className="mt-5 text-xs text-[#777777]">© 2026 LUMEN. All rights reserved.</p></div>
      <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-7 gap-y-3 text-sm text-[#b7b7b7]"><Link className="hover:text-white" href="/movies">Movies</Link><Link className="hover:text-white" href="/tv">TV</Link><Link className="hover:text-white" href="/watchlist">Watchlist</Link><Link className="hover:text-white" href="/about">About</Link><Link className="hover:text-white" href="/contact">Contact</Link></nav>
    </div>
  </footer>;
}
