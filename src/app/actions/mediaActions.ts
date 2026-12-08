'use server';
import { failure, deleteMedia, saveMedia } from '@/lib/services';
import { revalidatePath } from 'next/cache';
export async function createMediaAction(input: unknown) { try {
    await saveMedia(input);
    revalidatePath("/", "layout");
    return { ok: true as const };
}
catch (e) {
    return { ok: false as const, error: failure(e).error };
} }
export async function updateMediaAction(id: string, input: unknown) { try {
    await saveMedia(input, id);
    revalidatePath("/", "layout");
    return { ok: true as const };
}
catch (e) {
    return { ok: false as const, error: failure(e).error };
} }
export async function deleteMediaAction(id: string) { try {
    await deleteMedia(id);
    revalidatePath("/", "layout");
    return { ok: true as const };
}
catch (e) {
    return { ok: false as const, error: failure(e).error };
} }
