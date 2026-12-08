import { api, changeWatchlist, getWatchlistItem } from '@/lib/services';
export async function PATCH(req: Request, ctx: {
    params: Promise<{
        id: string;
    }>;
}) { return api(async () => changeWatchlist((await ctx.params).id, await req.json()), 200); }
export async function DELETE(_req: Request, ctx: {
    params: Promise<{
        id: string;
    }>;
}) { return api(async () => changeWatchlist((await ctx.params).id), 200); }
export async function GET(_req: Request, ctx: {
    params: Promise<{
        id: string;
    }>;
}) { return api(async () => getWatchlistItem((await ctx.params).id)); }
