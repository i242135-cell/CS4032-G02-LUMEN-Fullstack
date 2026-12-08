import { api, getContacts, submitContact } from '@/lib/services';
export async function GET() { return api(async () => getContacts(), 200); }
export async function POST(req: Request) { return api(async () => submitContact(await req.json()), 201); }
