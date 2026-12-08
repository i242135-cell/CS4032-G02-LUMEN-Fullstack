import Link from "next/link";
export default function NotFound() {
  return <main className="mx-auto flex min-h-[65vh] max-w-2xl flex-col items-center justify-center px-5 text-center"><p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#f1f1ef]">SCENE NOT FOUND · 404</p><h1 className="mt-4 font-display text-5xl">This story ends here.</h1><p className="mt-5 leading-7 text-[#a9a9a9]">The page or title you were looking for isn&apos;t in our collection.</p><Link href="/" className="mt-8 rounded-lg bg-[#f1f1ef] px-6 py-3 text-sm font-semibold text-[#121212] hover:bg-[#e7e7e5]">Return to discover</Link></main>;
}
