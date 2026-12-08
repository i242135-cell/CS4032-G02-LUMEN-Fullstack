export default function MoviesLoading() {
  return <main className="w-full px-5 pt-14 sm:px-8 sm:pt-20 lg:px-12" aria-busy="true" aria-label="Loading movies">
    <div className="h-10 w-48 animate-pulse rounded-md bg-white/10 motion-reduce:animate-none" />
    <div className="mt-8 h-48 animate-pulse rounded-xl bg-white/[0.06] motion-reduce:animate-none" />
    <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
      {Array.from({ length: 10 }, (_, index) => <div key={index} className="aspect-[2/3] animate-pulse rounded-[10px] bg-white/[0.06] motion-reduce:animate-none" />)}
    </div>
  </main>;
}
