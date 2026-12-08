import Image from "next/image";

interface CastStripProps { cast: string[] }

const portraitPath = (name: string) => `/cast/${name.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}.webp`;

export default function CastStrip({ cast }: CastStripProps) {
  return <div className="grid grid-cols-2 gap-4 sm:flex sm:flex-wrap sm:gap-5">
    {cast.map((name) => <div key={name} className="min-w-0 sm:w-[185px]">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[10px] bg-[#252525]">
        <Image src={portraitPath(name)} alt={name} fill sizes="(max-width: 640px) 50vw, 185px" className="object-cover object-top transition-transform duration-500 hover:scale-[1.04] motion-reduce:transition-none" />
      </div>
      <p className="mt-3 text-sm font-medium text-[#f6f6f3]">{name}</p>
      <p className="mt-1 text-xs text-[#a9a9a9]">Cast</p>
    </div>)}
  </div>;
}
