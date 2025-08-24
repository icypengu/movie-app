export interface Movie {
  id: string;
  title: string;
  overview: string;
  posterPath: string;
  releaseDate: string;
  voteAverage: number;
  voteCount: number;
}

export interface MovieDetails extends Movie {
  runtime: number;
  genres: Array<{ id: number; name: string }>;
  budget: number;
  revenue: number;
  tagline: string;
  // Additional fields for enhanced details
  adult: boolean;
  backdropPath: string;
  belongsToCollection: any;
  homepage: string;
  imdbId: string;
  originalLanguage: string;
  originalTitle: string;
  popularity: number;
  productionCompanies: Array<{
    id: number;
    name: string;
    logoPath?: string;
    originCountry: string;
  }>;
  productionCountries: Array<{ iso31661: string; name: string }>;
  spokenLanguages: Array<{
    englishName: string;
    iso6391: string;
    name: string;
  }>;
  status: string;
  video: boolean;
  voteAverage: number;
  voteCount: number;
}

export interface CastMember {
  adult: boolean;
  gender: number;
  id: number;
  knownForDepartment: string;
  name: string;
  originalName: string;
  popularity: number;
  profilePath?: string;
  castId: number;
  character: string;
  creditId: string;
  order: number;
}

export interface CrewMember {
  adult: boolean;
  gender: number;
  id: number;
  knownForDepartment: string;
  name: string;
  originalName: string;
  popularity: number;
  profilePath?: string;
  creditId: string;
  department: string;
  job: string;
}

export interface MovieCredits {
  id: number;
  cast: CastMember[];
  crew: CrewMember[];
}

export interface MovieRecommendationsResponse {
  page: number;
  results: TMDBMovie[];
  totalPages: number;
  totalResults: number;
}

export interface MovieListResponse {
  page: number;
  results: Movie[];
  totalPages: number;
  totalResults: number;
}

export interface MovieListResult {
  movies: Movie[];
  totalPages: number;
}

export interface RecommendedMovie extends Movie {
  // Same as Movie but for recommended movies
}

// Account Types
export interface TMDBAccount {
  avatar: {
    gravatar: {
      hash: string;
    };
    tmdb: {
      avatar_path: string;
    };
  };
  id: number;
  include_adult: boolean;
  iso_3166_1: string;
  iso_639_1: string;
  name: string;
  username: string;
}

export interface Account {
  id: number;
  name: string;
  username: string;
  includeAdult: boolean;
  country: string;
  language: string;
  avatar: {
    gravatarHash: string;
    tmdbPath: string;
  };
}

// TMDB API Response Types (Raw API responses)
export interface TMDBMovie {
  adult: boolean;
  backdrop_path: string | null;
  genre_ids: number[];
  id: number;
  original_language: string;
  original_title: string;
  overview: string;
  popularity: number;
  poster_path: string | null;
  release_date: string;
  title: string;
  video: boolean;
  vote_average: number;
  vote_count: number;
}

export interface TMDBMovieListResponse {
  dates?: {
    maximum: string;
    minimum: string;
  };
  page: number;
  results: TMDBMovie[];
  total_pages: number;
  total_results: number;
}
