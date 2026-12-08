'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
export default function AuthForm({ register = false, callbackUrl = '/watchlist' }: {
    register?: boolean;
    callbackUrl?: string;
}) { const router = useRouter(); const [error, setError] = useState(''), [busy, setBusy] = useState(false); return <main className="mx-auto max-w-md px-5 py-20"><h1 className="font-display text-4xl">{register ? 'Create account' : 'Welcome back'}</h1><form method="post" className="mt-8 space-y-5 rounded-xl border border-white/10 bg-[#141414] p-6" onSubmit={async (e) => { e.preventDefault(); const d = Object.fromEntries(new FormData(e.currentTarget)); setError(''); setBusy(true); try {
    if (register) {
        const r = await fetch('/api/auth/register', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(d) });
        if (!r.ok) {
            setError((await r.json()).error);
            return;
        }
        router.push('/login');
    }
    else {
        const r = await fetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(d),
        });
        if (!r.ok) {
            setError((await r.json()).error ?? 'Unable to log in.');
            return;
        }
        window.location.assign(callbackUrl);
    }
}
catch {
    setError('Unable to continue. Please try again.');
}
finally {
    setBusy(false);
} }}>{(register ? ['name', 'email', 'password'] : ['email', 'password']).map(n => <label key={n} className="block capitalize">{n}<input required name={n} type={n === 'name' ? 'text' : n} minLength={n === 'password' && register ? 6 : undefined} className="mt-2 block w-full rounded border border-white/15 bg-[#090909] p-3"/></label>)}{error && <p role="alert" className="text-red-300">{error}</p>}<button disabled={busy} className="w-full rounded bg-white p-3 font-semibold text-black">{busy ? 'Please wait…' : register ? 'Register' : 'Login'}</button></form><Link className="mt-5 block underline" href={register ? '/login' : '/register'}>{register ? 'Already registered? Login' : 'New here? Register'}</Link></main>; }
