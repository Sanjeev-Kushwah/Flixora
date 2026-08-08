import type { Movie, TMDBResponse, VideoResults, Credits } from "@/types/movie";

const CACHE_TTL_MS = 5 * 60 * 1000;
const cache = new Map<string, { value: unknown; expiresAt: number }>();

function getCacheKey(path: string, query: Record<string, string | number | boolean | undefined>) {
    const params = new URLSearchParams();

    Object.entries(query).forEach(([key, value]) => {
        if (value === undefined || value === null || value === "") return;
        params.set(key, String(value));
    });

    const queryString = params.toString();
    return `${path}${queryString ? `?${queryString}` : ""}`;
}

async function requestTMDB<T>(path: string, query: Record<string, string | number | boolean | undefined> = {}): Promise<T> {
    const cacheKey = getCacheKey(path, query);
    const cached = cache.get(cacheKey);

    if (cached && cached.expiresAt > Date.now()) {
        return cached.value as T;
    }

    const url = new URL(`/api/tmdb/${path.replace(/^\/+/, "")}`, typeof window !== "undefined" ? window.location.origin : "http://localhost:3000");

    Object.entries(query).forEach(([key, value]) => {
        if (value === undefined || value === null || value === "") return;
        url.searchParams.set(key, String(value));
    });

    const response = await fetch(url.toString(), { cache: "no-store" });

    if (!response.ok) {
        throw new Error(`TMDB request failed for ${path}`);
    }

    const data = (await response.json()) as T;
    cache.set(cacheKey, { value: data, expiresAt: Date.now() + CACHE_TTL_MS });
    return data;
}

function normalizeMovie(movie: Partial<Movie> | null | undefined): Movie {
    return {
        id: movie?.id ?? 0,
        title: movie?.title || movie?.name || "Untitled",
        name: movie?.name,
        overview: movie?.overview || "No overview available yet.",
        poster_path: movie?.poster_path ?? null,
        backdrop_path: movie?.backdrop_path ?? null,
        vote_average: movie?.vote_average ?? 0,
        vote_count: movie?.vote_count ?? 0,
        release_date: movie?.release_date || movie?.first_air_date || "",
        first_air_date: movie?.first_air_date,
        genre_ids: movie?.genre_ids ?? [],
        genres: movie?.genres ?? [],
        runtime: movie?.runtime ?? 0,
        episode_run_time: movie?.episode_run_time,
        media_type: movie?.media_type,
        popularity: movie?.popularity ?? 0,
        original_language: movie?.original_language || "en",
        adult: movie?.adult ?? false,
        video: movie?.video ?? false,
        original_title: movie?.original_title || movie?.title || movie?.name || "Untitled",
        tagline: movie?.tagline,
        status: movie?.status,
        budget: movie?.budget,
        revenue: movie?.revenue,
        production_companies: movie?.production_companies ?? [],
        production_countries: movie?.production_countries ?? [],
        spoken_languages: movie?.spoken_languages ?? [],
        credits: movie?.credits ?? { cast: [], crew: [] },
        videos: movie?.videos ?? { results: [] },
        similar: movie?.similar ?? { results: [] },
        recommendations: movie?.recommendations ?? { results: [] },
    };
}

export async function getTrendingMovies(timeWindow: "day" | "week" = "week"): Promise<Movie[]> {
    const response = await requestTMDB<TMDBResponse<Movie>>(`/trending/all/${timeWindow}`);
    return (response.results || []).map(normalizeMovie);
}

export async function getNowPlayingMovies(page = 1): Promise<TMDBResponse<Movie>> {
    const response = await requestTMDB<TMDBResponse<Movie>>("/movie/now_playing", { page });
    return { ...response, results: (response.results || []).map(normalizeMovie) };
}

export async function getTopRatedMovies(page = 1): Promise<TMDBResponse<Movie>> {
    const response = await requestTMDB<TMDBResponse<Movie>>("/movie/top_rated", { page });
    return { ...response, results: (response.results || []).map(normalizeMovie) };
}

export async function getPopularMovies(page = 1): Promise<TMDBResponse<Movie>> {
    const response = await requestTMDB<TMDBResponse<Movie>>("/movie/popular", { page });
    return { ...response, results: (response.results || []).map(normalizeMovie) };
}

export async function getUpcomingMovies(page = 1): Promise<TMDBResponse<Movie>> {
    const response = await requestTMDB<TMDBResponse<Movie>>("/movie/upcoming", { page });
    return { ...response, results: (response.results || []).map(normalizeMovie) };
}

export async function getMoviesByGenre(genreId: number, page = 1): Promise<TMDBResponse<Movie>> {
    const response = await requestTMDB<TMDBResponse<Movie>>("/discover/movie", {
        with_genres: genreId,
        sort_by: "popularity.desc",
        page,
    });
    return { ...response, results: (response.results || []).map(normalizeMovie) };
}

export async function getMoviesByLanguage(language: string, page = 1): Promise<TMDBResponse<Movie>> {
    const response = await requestTMDB<TMDBResponse<Movie>>("/discover/movie", {
        with_original_language: language,
        sort_by: "popularity.desc",
        page,
    });
    return { ...response, results: (response.results || []).map(normalizeMovie) };
}

export async function getMoviesByCountry(countryCode: string, page = 1): Promise<TMDBResponse<Movie>> {
    const response = await requestTMDB<TMDBResponse<Movie>>("/discover/movie", {
        region: countryCode,
        sort_by: "popularity.desc",
        page,
    });
    return { ...response, results: (response.results || []).map(normalizeMovie) };
}

export async function getMovieDetails(id: number): Promise<Movie> {
    const response = await requestTMDB<Movie>(`/movie/${id}`, {
        append_to_response: "credits,videos,similar,recommendations",
    });
    return normalizeMovie(response);
}

export async function getMovieVideos(id: number): Promise<VideoResults> {
    return requestTMDB<VideoResults>(`/movie/${id}/videos`);
}

export async function getSimilarMovies(id: number): Promise<Movie[]> {
    const response = await requestTMDB<TMDBResponse<Movie>>(`/movie/${id}/similar`);
    return (response.results || []).map(normalizeMovie);
}

export async function getMovieRecommendations(id: number): Promise<Movie[]> {
    const response = await requestTMDB<TMDBResponse<Movie>>(`/movie/${id}/recommendations`);
    return (response.results || []).map(normalizeMovie);
}

export async function searchTMDBMovies(query: string, page = 1): Promise<TMDBResponse<Movie>> {
    const response = await requestTMDB<TMDBResponse<Movie>>("/search/multi", {
        query,
        page,
        include_adult: false,
    });
    return {
        ...response,
        results: (response.results || []).filter((item) => item.media_type !== "tv").map(normalizeMovie),
    };
}
