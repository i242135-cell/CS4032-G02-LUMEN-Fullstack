export type Mood = "Thoughtful" | "Thrilling" | "Comforting" | "Adventurous" | "Dreamlike";
export type Kind = "movie" | "tv";
export interface Movie {
    id: string;
    dbId?: string;
    backdrop?: string;
    title: string;
    year: number;
    rating: number;
    runtime: string;
    genres: string[];
    mood: Mood;
    kind: Kind;
    poster: string;
    overview: string;
    synopsis: string;
    director: string;
    cast: string[];
    providers: string[];
    trailerId: string;
    featured?: boolean;
    trending?: boolean;
}
export const movieHref = (item: Movie) => item.kind === "tv" ? `/tv/${item.id}` : `/movies/${item.id}`;
