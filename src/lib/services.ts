import { auth } from '@/auth';
import { prisma } from './prisma';
import { mediaSelect } from './catalog';
import { contactSchema, registerSchema, mediaSchema, watchSchema, statusSchema, reviewSchema, objectId, listSchema } from './validation';
import { Prisma } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { ZodError } from 'zod';
export class Problem extends Error {
    constructor(public status: number, message: string) { super(message); }
}
export async function requireUser(admin = false) {
    const session = await auth();
    if (!session?.user?.id) throw new Problem(401, 'Please log in.');
    // Re-read the role so an account cannot keep old permissions from its cookie.
    const user = await prisma.user.findUnique({ where: { id: session.user.id }, select: { id: true, role: true, name: true } });
    if (!user) throw new Problem(401, 'Please log in.');
    if (admin && user.role !== 'ADMIN') throw new Problem(403, 'Admin access required.');
    return user;
}
export function failure(e: unknown) { if (e instanceof Problem)
    return { status: e.status, error: e.message }; if (e instanceof ZodError)
    return { status: 400, error: e.issues[0]?.message ?? 'Invalid input.' }; if (e instanceof SyntaxError)
    return { status: 400, error: 'Invalid JSON.' }; if (e instanceof Prisma.PrismaClientKnownRequestError) {
    if (e.code === 'P2002')
        return { status: 400, error: 'This email or unique value already exists.' };
    if (e.code === 'P2025')
        return { status: 404, error: 'Record not found.' };
} return { status: 500, error: 'Something went wrong. Please try again.' }; }
export async function api(fn: () => Promise<unknown>, status = 200) { try {
    return Response.json(await fn(), { status });
}
catch (e) {
    const f = failure(e);
    return Response.json({ error: f.error }, { status: f.status });
} }
export async function register(input: unknown) { const { password, ...data } = registerSchema.parse(input); return prisma.user.create({ data: { ...data, passwordHash: await bcrypt.hash(password, 12) }, select: { id: true, name: true, email: true, role: true } }); }
export async function listMedia(input: unknown) { const { q, type, genre, page, limit } = listSchema.parse(input); const where: Prisma.MediaItemWhereInput = { type, ...(q ? { OR: [{ title: { contains: q, mode: 'insensitive' } }, { director: { contains: q, mode: 'insensitive' } }, { genres: { some: { name: { contains: q, mode: 'insensitive' } } } }] } : {}), ...(genre ? { genres: { some: { name: genre } } } : {}) }; const [items, total] = await Promise.all([prisma.mediaItem.findMany({ where, select: mediaSelect, skip: (page - 1) * limit, take: limit, orderBy: { title: 'asc' } }), prisma.mediaItem.count({ where })]); return { items, total, page, totalPages: Math.ceil(total / limit) }; }
export async function getMedia(id: string) { objectId.parse(id); const item = await prisma.mediaItem.findUnique({ where: { id }, select: { ...mediaSelect, reviews: { select: reviewSelect } } }); if (!item)
    throw new Problem(404, 'Title not found.'); return item; }
const reviewSelect = { id: true, rating: true, comment: true, createdAt: true, userId: true, mediaItemId: true, user: { select: { id: true, name: true } } } satisfies Prisma.ReviewSelect;
export async function saveMedia(input: unknown, id?: string) { await requireUser(true); if (id) {
    objectId.parse(id);
    await getMedia(id);
} const { genres, cast, ...data } = (id ? mediaSchema.partial() : mediaSchema).parse(input); const links = genres ? await Promise.all([...new Set(genres)].map(name => prisma.genre.upsert({ where: { name }, create: { name, mediaIds: [] }, update: {}, select: { id: true } }))) : undefined; const update = { ...data, ...(cast ? { cast: cast.map(name => ({ name })) } : {}), ...(links ? { genres: { set: links } } : {}) }; if (id)
    return prisma.mediaItem.update({ where: { id }, data: update, select: mediaSelect }); const full = mediaSchema.parse(input); const { genres: _g, cast: members, ...fields } = full; void _g; return prisma.mediaItem.create({ data: { ...fields, cast: members.map(name => ({ name })), genres: { connect: links ?? [] } }, select: mediaSelect }); }
export async function deleteMedia(id: string) { await requireUser(true); await getMedia(id); await prisma.$transaction(async (tx) => { await tx.review.deleteMany({ where: { mediaItemId: id } }); await tx.watchlistItem.deleteMany({ where: { mediaItemId: id } }); await tx.mediaItem.update({ where: { id }, data: { genres: { set: [] } }, select: { id: true } }); await tx.mediaItem.delete({ where: { id }, select: { id: true } }); }); return { ok: true }; }
export async function getWatchlist() { const user = await requireUser(); return prisma.watchlistItem.findMany({ where: { userId: user.id }, select: { id: true, status: true, addedAt: true, mediaItem: { select: mediaSelect } }, orderBy: { addedAt: 'desc' } }); }
export async function toggleWatchlist(input: unknown) { const user = await requireUser(); const { mediaItemId } = watchSchema.parse(input); const media = await prisma.mediaItem.findFirst({ where: /^[a-f0-9]{24}$/i.test(mediaItemId) ? { id: mediaItemId } : { slug: mediaItemId }, select: { id: true } }); if (!media)
    throw new Problem(404, 'Title not found.'); const key = { userId: user.id, mediaItemId: media.id }; const item = await prisma.watchlistItem.findUnique({ where: { userId_mediaItemId: key }, select: { id: true } }); if (item) {
    await prisma.watchlistItem.delete({ where: { id: item.id } });
    return { saved: false };
} await prisma.watchlistItem.create({ data: key }); return { saved: true }; }
export async function changeWatchlist(id: string, input?: unknown) { const user = await requireUser(); objectId.parse(id); const item = await prisma.watchlistItem.findUnique({ where: { id }, select: { userId: true } }); if (!item)
    throw new Problem(404, 'Watchlist item not found.'); if (item.userId !== user.id)
    throw new Problem(403, 'This item belongs to another user.'); if (input === undefined) {
    await prisma.watchlistItem.delete({ where: { id } });
    return { ok: true };
} return prisma.watchlistItem.update({ where: { id }, data: statusSchema.parse(input), select: { id: true, status: true } }); }
export async function getReviews(id: unknown) { const mediaItemId = objectId.parse(id); await getMedia(mediaItemId); return prisma.review.findMany({ where: { mediaItemId }, select: reviewSelect, orderBy: { createdAt: 'desc' } }); }
export async function createReview(input: unknown) { const user = await requireUser(); const data = reviewSchema.parse(input); await getMedia(data.mediaItemId); return prisma.review.create({ data: { ...data, userId: user.id }, select: reviewSelect }); }
export async function deleteReview(id: string) { const user = await requireUser(); objectId.parse(id); const r = await prisma.review.findUnique({ where: { id }, select: { userId: true } }); if (!r)
    throw new Problem(404, 'Review not found.'); if (r.userId !== user.id && user.role !== 'ADMIN')
    throw new Problem(403, 'You cannot delete this review.'); await prisma.review.delete({ where: { id } }); return { ok: true }; }
export async function submitContact(input: unknown) { return prisma.contactMessage.create({ data: contactSchema.parse(input), select: { id: true, createdAt: true } }); }
export async function getContacts() { await requireUser(true); return prisma.contactMessage.findMany({ select: { id: true, name: true, email: true, subject: true, message: true, createdAt: true }, orderBy: { createdAt: 'desc' } }); }
export async function getWatchlistItem(id: string) { const user = await requireUser(); objectId.parse(id); const item = await prisma.watchlistItem.findUnique({ where: { id }, select: { id: true, userId: true, status: true, addedAt: true, mediaItem: { select: mediaSelect } } }); if (!item)
    throw new Problem(404, 'Watchlist item not found.'); if (item.userId !== user.id)
    throw new Problem(403, 'This item belongs to another user.'); const { userId, ...safe } = item; void userId; return safe; }
