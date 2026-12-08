import { api, getWatchlist, toggleWatchlist } from '@/lib/services';
export async function GET() { return api(async () => getWatchlist(), 200); }
export async function POST(req: Request) { return api(async () => toggleWatchlist(await req.json()), 200); }
