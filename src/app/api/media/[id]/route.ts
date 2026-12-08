import { api, deleteMedia, getMedia, saveMedia } from '@/lib/services';
export async function GET(_req: Request, ctx: {
    params: Promise<{
        id: string;
    }>;
}) { return api(async () => getMedia((await ctx.params).id), 200); }
export async function PATCH(req: Request, ctx: {
    params: Promise<{
        id: string;
    }>;
}) { return api(async () => saveMedia(await req.json(), (await ctx.params).id), 200); }
export async function DELETE(_req: Request, ctx: {
    params: Promise<{
        id: string;
    }>;
}) { return api(async () => deleteMedia((await ctx.params).id), 200); }
