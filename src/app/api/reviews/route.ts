import { api, createReview, getReviews } from '@/lib/services';
export async function GET(req: Request) { return api(async () => getReviews(new URL(req.url).searchParams.get("mediaItemId")), 200); }
export async function POST(req: Request) { return api(async () => createReview(await req.json()), 201); }
