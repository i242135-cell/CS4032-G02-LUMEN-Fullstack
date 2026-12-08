"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, Search, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useWatchlist } from "./WatchlistProvider";
import SearchPanel from "./SearchPanel";

import type { Movie } from "@/lib/movies";
interface NavbarProps { brand?: string; user?: {name?:string|null;role:string}; catalog:Movie[] }

const links = [
  { href: "/", label: "Discover" },
  { href: "/movies", label: "Movies" },
  { href: "/tv", label: "TV" },
  { href: "/watchlist", label: "Watchlist" },
];

export default function Navbar({ brand = "LUMEN", user, catalog }: NavbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [logoutError, setLogoutError] = useState("");
  const { ids } = useWatchlist();
  const active = (href: string) => pathname === href || (href !== "/" && pathname.startsWith(href + "/"));

  useEffect(() => {
    const closeOnBack = () => { setOpen(false); setSearchOpen(false); };
    window.addEventListener("popstate", closeOnBack);
    return () => window.removeEventListener("popstate", closeOnBack);
  }, []);

  return <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-[#090909]/95 backdrop-blur-md">
    <div className="flex h-[68px] w-full items-center justify-between px-5 sm:px-8 lg:px-12">
      <Link href="/" onClick={() => setOpen(false)} className="font-display text-[22px] font-bold tracking-[-0.07em] text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">{brand}</Link>
      <div className="flex h-full items-center gap-6 sm:gap-8 lg:gap-10">
        <nav aria-label="Main navigation" className="hidden h-full items-center gap-6 md:flex lg:gap-9">
          {links.map((link) => <Link key={link.href} href={link.href} aria-current={active(link.href) ? "page" : undefined} className={`flex h-full items-center text-[13px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-white ${active(link.href) ? "text-white" : "text-[#929292] hover:text-white"}`}>{link.label}{link.href === "/watchlist" && ids.length > 0 && <span className="ml-1.5 text-[11px] text-[#929292]">{ids.length}</span>}</Link>)}
        </nav>
        {user ? <div className="flex items-center gap-2 text-xs"><span className="hidden lg:inline">{user.name} · {user.role}</span>{user.role === "ADMIN" && <Link href="/admin">Admin</Link>}<button type="button" onClick={async () => { setLogoutError(""); try { const response = await fetch('/api/auth/logout', { method: 'POST' }); if (!response.ok) throw Error(); router.replace('/'); router.refresh(); } catch { setLogoutError('Could not log out. Please try again.'); } }}>Logout</button>{logoutError && <span role="alert" className="text-red-300">{logoutError}</span>}</div> : <Link href="/login" className="text-sm">Login</Link>}<button type="button" onClick={() => { setOpen(false); setSearchOpen(true); }} aria-label="Search movies and series" aria-haspopup="dialog" aria-expanded={searchOpen} className="inline-flex h-10 w-10 items-center justify-center text-[#d4d4d4] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"><Search size={20} strokeWidth={1.7} aria-hidden /></button>
        <button type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)} className="inline-flex h-10 w-10 items-center justify-center text-[#d4d4d4] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:hidden">{open ? <X size={22} strokeWidth={1.6} /> : <Menu size={22} strokeWidth={1.6} />}</button>
      </div>
    </div>
    {open && <nav aria-label="Mobile navigation" className="absolute inset-x-0 top-[68px] border-b border-white/10 bg-[#090909] px-5 py-3 shadow-2xl md:hidden">{links.map((link) => <Link key={link.href} href={link.href} aria-current={active(link.href) ? "page" : undefined} onClick={() => setOpen(false)} className={`block border-b border-white/[0.07] py-3.5 text-sm font-medium last:border-0 ${active(link.href) ? "text-white" : "text-[#a7a7a7]"}`}>{link.label}{link.href === "/watchlist" && ids.length > 0 && <span className="ml-2 text-[#929292]">{ids.length}</span>}</Link>)}</nav>}
    {searchOpen && <SearchPanel catalog={catalog} onClose={() => setSearchOpen(false)} />}
  </header>;
}
