import { PrismaClient } from '@prisma/client';
import { catalog } from './catalog';

const prisma = new PrismaClient();
const backdrops: Record<string, string> = {
  interstellar: '/backdrops/interstellar-water.webp',
  'spider-verse': '/backdrops/spider-verse.webp',
  'dune-part-two': '/backdrops/dune-part-two.webp',
};

async function main() {
  for (const item of catalog) {
    const genres = await Promise.all(item.genres.map((name) =>
      prisma.genre.upsert({
        where: { name },
        create: { name, mediaIds: [] },
        update: {},
        select: { id: true },
      }),
    ));

    const data = {
      slug: item.id,
      title: item.title,
      type: item.kind === 'movie' ? 'MOVIE' as const : 'TV' as const,
      synopsis: item.synopsis,
      overview: item.overview,
      releaseYear: item.year,
      durationOrSeasons: item.runtime,
      rating: item.rating,
      posterUrl: item.poster,
      backdropUrl: backdrops[item.id] ?? item.poster,
      trailerUrl: `https://www.youtube.com/watch?v=${item.trailerId}`,
      director: item.director,
      mood: item.mood,
      providers: item.providers,
      cast: item.cast.map((name) => ({ name })),
      featured: !!item.featured,
      trending: !!item.trending,
    };

    await prisma.mediaItem.upsert({
      where: { slug: item.id },
      create: { ...data, genres: { connect: genres } },
      update: { ...data, genres: { set: genres } },
    });
  }

  console.log(`Seeded ${catalog.length} catalog titles without demo accounts`);
}

main()
  .catch((error) => { console.error(error); process.exitCode = 1; })
  .finally(() => prisma.$disconnect());
