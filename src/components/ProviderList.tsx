interface ProviderListProps { providers: string[] }
export default function ProviderList({ providers }: ProviderListProps) {
  return <div className="flex flex-wrap gap-2">{providers.map((name) => <span key={name} className="rounded-lg border border-white/15 bg-[#1a1a1a] px-4 py-2.5 text-sm text-[#dededc]">{name}</span>)}</div>;
}
