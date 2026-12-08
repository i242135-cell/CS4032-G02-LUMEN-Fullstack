import { pageUser } from '@/lib/page-auth';
import { redirect } from 'next/navigation';
export default async function Page() { const user = await pageUser('/dashboard'); redirect(user.role === 'ADMIN' ? '/admin' : '/watchlist'); }
