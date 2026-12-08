"use client";
import { useEffect } from "react";
export default function ErrorPage({ error, reset }: {
    error: Error & {
        digest?: string;
    };
    reset: () => void;
}) {
    useEffect(() => { console.error(error); }, [error]);
    return <main className="mx-auto flex min-h-[65vh] max-w-2xl flex-col items-center justify-center px-5 text-center"><p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#f1f1ef]">A PAUSE IN THE STORY</p><h1 className="mt-4 font-display text-5xl">Something went wrong.</h1><p className="mt-5 leading-7 text-[#a9a9a9]">We couldn&apos;t show this page right now. Try again to continue exploring.</p><button type="button" onClick={() => reset()} className="mt-8 rounded-lg bg-[#f1f1ef] px-6 py-3 text-sm font-semibold text-[#121212] hover:bg-[#e7e7e5] focus-visible:outline-2 focus-visible:outline-[#f1f1ef]">Try again</button></main>;
}
