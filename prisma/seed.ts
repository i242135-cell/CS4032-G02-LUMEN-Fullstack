import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { catalog } from './catalog';
const prisma = new PrismaClient();
async function main() {
    const accounts = await Promise.all([['Admin', 'admin@test.com', 'Admin@123', 'ADMIN'], ['Demo User', 'user@test.com', 'User@123', 'USER'], ['Second Viewer', 'viewer@test.com', 'Viewer@123', 'USER']].map(async ([name, email, password, role]) => prisma.user.upsert({ where: { email }, update: {}, create: { name, email, passwordHash: await bcrypt.hash(password, 12), role: role as 'ADMIN' | 'USER' }, select: { id: true } })));
    for (const m of catalog) {
        const genres = await Promise.all(m.genres.map(name => prisma.genre.upsert({ where: { name }, create: { name, mediaIds: [] }, update: {}, select: { id: true } })));
        const data = { slug: m.id, title: m.title, type: m.kind === 'movie' ? 'MOVIE' as const : 'TV' as const, synopsis: m.synopsis, overview: m.overview, releaseYear: m.year, durationOrSeasons: m.runtime, rating: m.rating, posterUrl: m.poster, backdropUrl: ({ 'interstellar': '/backdrops/interstellar-water.webp', 'spider-verse': '/backdrops/spider-verse.webp', 'dune-part-two': '/backdrops/dune-part-two.webp' } as Record<string, string>)[m.id] ?? m.poster, trailerUrl: `https://www.youtube.com/watch?v=${m.trailerId}`, director: m.director, mood: m.mood, providers: m.providers, cast: m.cast.map(name => ({ name })), featured: !!m.featured, trending: !!m.trending };
        const row = await prisma.mediaItem.upsert({ where: { slug: m.id }, create: { ...data, genres: { connect: genres } }, update: { ...data, genres: { set: genres } }, select: { id: true } });
        if (m.id === 'interstellar') {
            const key = { userId: accounts[2].id, mediaItemId: row.id };
            await prisma.watchlistItem.upsert({ where: { userId_mediaItemId: key }, update: {}, create: key });
        }
        if (m.id === 'interstellar' || m.id === 'severance') {
            await prisma.watchlistItem.upsert({ where: { userId_mediaItemId: { userId: accounts[1].id, mediaItemId: row.id } }, update: {}, create: { userId: accounts[1].id, mediaItemId: row.id } });
            if (!await prisma.review.findFirst({ where: { userId: accounts[1].id, mediaItemId: row.id } }))
                await prisma.review.create({ data: { userId: accounts[1].id, mediaItemId: row.id, rating: 5, comment: 'A memorable story and excellent performances.' } });
        }
    }
    console.log(`Seeded ${catalog.length} titles and demo accounts`);
}
main().catch(e => { console.error(e); process.exitCode = 1; }).finally(() => prisma.$disconnect());
