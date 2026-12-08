'use server';
import { failure, createReview, deleteReview } from '@/lib/services';
import { revalidatePath } from 'next/cache';
export async function createReviewAction(input: unknown) { try {
    await createReview(input);
    revalidatePath("/", "layout");
    return { ok: true as const };
}
catch (e) {
    return { ok: false as const, error: failure(e).error };
} }
export async function deleteReviewAction(id: string) { try {
    await deleteReview(id);
    revalidatePath("/", "layout");
    return { ok: true as const };
}
catch (e) {
    return { ok: false as const, error: failure(e).error };
} }
