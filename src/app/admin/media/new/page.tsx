import { pageUser } from '@/lib/page-auth';
import AdminMediaForm from '@/components/AdminMediaForm';
export default async function Page() { await pageUser('/admin/media/new', true); return <main className="mx-auto max-w-2xl p-8"><h1 className="mb-8 text-3xl">Add title</h1><AdminMediaForm /></main>; }
