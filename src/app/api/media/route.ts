import { api, listMedia, saveMedia } from '@/lib/services';
export async function GET(req: Request) { return api(async () => listMedia(Object.fromEntries(new URL(req.url).searchParams)), 200); }
export async function POST(req: Request) { return api(async () => saveMedia(await req.json()), 201); }
