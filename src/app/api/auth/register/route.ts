import { api, register } from '@/lib/services';
export async function POST(req: Request) { return api(async () => register(await req.json()), 201); }
