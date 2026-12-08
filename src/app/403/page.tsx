import Link from 'next/link';
export default function Page() { return <main className="p-20"><h1 className="text-4xl">403 — Access forbidden</h1><p className="my-5">You do not have permission to open this page.</p><Link href="/" className="underline">Return home</Link></main>; }
