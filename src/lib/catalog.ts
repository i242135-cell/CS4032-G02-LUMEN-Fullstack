import { prisma } from './prisma';
import type { Prisma } from '@prisma/client';
import type { Movie, Mood } from './movies';
export const mediaSelect = { id: true, slug: true, title: true, type: true, synopsis: true, overview: true, releaseYear: true, durationOrSeasons: true, rating: true, posterUrl: true, backdropUrl: true, trailerUrl: true, director: true, mood: true, providers: true, featured: true, trending: true, cast: true, genres: { select: { id: true, name: true } }, createdAt: true } satisfies Prisma.MediaItemSelect;
export type Media = Prisma.MediaItemGetPayload<{
    select: typeof mediaSelect;
}>;
export function toMovie(m: Media): Movie { return { id: m.slug, dbId: m.id, title: m.title, year: m.releaseYear, rating: m.rating, runtime: m.durationOrSeasons, genres: m.genres.map(g => g.name), mood: m.mood as Mood, kind: m.type === 'MOVIE' ? 'movie' : 'tv', poster: m.posterUrl, backdrop: m.backdropUrl, overview: m.overview, synopsis: m.synopsis, director: m.director, cast: m.cast.map(c => c.name), providers: m.providers, trailerId: new URL(m.trailerUrl).searchParams.get('v') ?? '', featured: m.featured, trending: m.trending }; }
export async function getCatalog(type?: 'MOVIE' | 'TV') { return (await prisma.mediaItem.findMany({ where: { type }, select: mediaSelect, orderBy: { createdAt: 'asc' } })).map(toMovie); }
export async function getTitle(slug: string, type: 'MOVIE' | 'TV') { const m = await prisma.mediaItem.findFirst({ where: { slug, type }, select: mediaSelect }); return m ? toMovie(m) : null; }
