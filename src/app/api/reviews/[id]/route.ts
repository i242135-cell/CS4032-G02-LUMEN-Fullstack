import { api, deleteReview } from '@/lib/services';
export async function DELETE(_req: Request, ctx: {
    params: Promise<{
        id: string;
    }>;
}) { return api(async () => deleteReview((await ctx.params).id), 200); }
