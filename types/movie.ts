export interface Movie {
  id: number;
  title: string;
  name?: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  vote_average: number;
  vote_count: number;
  release_date: string;
  first_air_date?: string;
  genre_ids: number[];
  genres?: Genre[];
  runtime?: number;
  episode_run_time?: number[];
  media_type?: "movie" | "tv";
  popularity: number;
  original_language: string;
  adult: boolean;
  video: boolean;
  original_title?: string;
  tagline?: string;
  status?: string;
  budget?: number;
  revenue?: number;
  production_companies?: ProductionCompany[];
  production_countries?: ProductionCountry[];
  spoken_languages?: SpokenLanguage[];
  credits?: Credits;
  videos?: VideoResults;
  similar?: { results: Movie[] };
  recommendations?: { results: Movie[] };
}

export interface Genre {
  id: number;
  name: string;
}

export interface ProductionCompany {
  id: number;
  name: string;
  logo_path: string | null;
  origin_country: string;
}

export interface ProductionCountry {
  iso_3166_1: string;
  name: string;
}

export interface SpokenLanguage {
  english_name: string;
  iso_639_1: string;
  name: string;
}

export interface Credits {
  cast: CastMember[];
  crew: CrewMember[];
}

export interface CastMember {
  id: number;
  name: string;
  character: string;
  profile_path: string | null;
  order: number;
}

export interface CrewMember {
  id: number;
  name: string;
  job: string;
  department: string;
  profile_path: string | null;
}

export interface VideoResult {
  id: string;
  key: string;
  name: string;
  site: string;
  type: string;
  official: boolean;
}

export interface VideoResults {
  results: VideoResult[];
}

export interface TMDBResponse<T> {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
}

export interface WatchlistItem {
  id: number;
  title: string;
  poster_path: string | null;
  vote_average: number;
  release_date: string;
  genre_ids: number[];
  addedAt: string;
}

export interface WatchHistoryItem {
  id: number;
  title: string;
  poster_path: string | null;
  progress: number; // 0-100
  duration: number; // seconds
  watchedAt: string;
}

export type GenreCategory =
  | "trending"
  | "new_releases"
  | "top_rated"
  | "action"
  | "horror"
  | "comedy"
  | "sci_fi"
  | "romance"
  | "anime";

export interface FilterOptions {
  genre?: number;
  year?: number;
  rating?: number;
  language?: string;
  sortBy?: "popularity" | "vote_average" | "release_date" | "revenue";
}
