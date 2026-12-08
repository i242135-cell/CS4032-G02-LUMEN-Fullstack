import AuthForm from '@/components/AuthForm';
export default async function Page({ searchParams }: {
    searchParams: Promise<{
        callbackUrl?: string;
    }>;
}) { const { callbackUrl } = await searchParams; const safe = typeof callbackUrl === 'string' && callbackUrl.startsWith('/') && !callbackUrl.startsWith('//') && !callbackUrl.includes('\\') ? callbackUrl : '/dashboard'; return <AuthForm callbackUrl={safe}/>; }
