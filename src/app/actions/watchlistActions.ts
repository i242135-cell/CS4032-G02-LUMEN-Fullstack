'use server';
import { failure, changeWatchlist, toggleWatchlist } from '@/lib/services';
import { revalidatePath } from 'next/cache';
export async function toggleWatchlistAction(input: unknown) { try {
    await toggleWatchlist(input);
    revalidatePath("/", "layout");
    return { ok: true as const };
}
catch (e) {
    return { ok: false as const, error: failure(e).error };
} }
export async function updateWatchlistStatusAction(id: string, input: unknown) { try {
    await changeWatchlist(id, input);
    revalidatePath("/", "layout");
    return { ok: true as const };
}
catch (e) {
    return { ok: false as const, error: failure(e).error };
} }
