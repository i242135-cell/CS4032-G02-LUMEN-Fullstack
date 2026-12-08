'use server';
import { failure, submitContact } from '@/lib/services';
import { revalidatePath } from 'next/cache';
export async function submitContactAction(input: unknown) { try {
    await submitContact(input);
    revalidatePath("/", "layout");
    return { ok: true as const };
}
catch (e) {
    return { ok: false as const, error: failure(e).error };
} }
