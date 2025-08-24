import { API_CONFIG, API_ENDPOINTS } from "@/config/api";
import {
  apiClient,
  handleApiError,
  validateApiKey,
  buildImageUrl,
} from "@/config/ky";
import {
  Movie,
  MovieDetails,
  MovieCredits,
  MovieRecommendationsResponse,
  MovieListResult,
  TMDBMovie,
  TMDBMovieListResponse,
  TMDBAccount,
  Account,
} from "@/types/Movie";

class MovieService {
  constructor() {
    // Validate API key on service initialization
    validateApiKey();
  }

  private async makeRequest<T>(
    endpoint: string,
    params: Record<string, any> = {},
  ): Promise<T> {
    try {
      // Build query string from params
      const queryParams = new URLSearchParams();

      // Always include language parameter
      queryParams.set("language", "en-US");

      // Add other parameters
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          queryParams.set(key, value.toString());
        }
      });

      const queryString = queryParams.toString();
      const fullEndpoint = queryString
        ? `${endpoint}?${queryString}`
        : endpoint;

      const response = await apiClient.get(fullEndpoint).json<T>();
      return response;
    } catch (error) {
      const errorMessage = handleApiError(error);
      console.error("MovieService Error:", errorMessage);
      throw new Error(errorMessage);
    }
  }

  private mapMovie(apiMovie: TMDBMovie): Movie {
    return {
      id: apiMovie.id.toString(),
      title: apiMovie.title,
      overview: apiMovie.overview,
      posterPath: apiMovie.poster_path || "",
      releaseDate: apiMovie.release_date,
      voteAverage: apiMovie.vote_average,
      voteCount: apiMovie.vote_count,
    };
  }

  private mapAccount(apiAccount: TMDBAccount): Account {
    return {
      id: apiAccount.id,
      name: apiAccount.name,
      username: apiAccount.username,
      includeAdult: apiAccount.include_adult,
      country: apiAccount.iso_3166_1,
      language: apiAccount.iso_639_1,
      avatar: {
        gravatarHash: apiAccount.avatar.gravatar.hash,
        tmdbPath: apiAccount.avatar.tmdb.avatar_path,
      },
    };
  }

  private mapMovieDetails(movie: any): MovieDetails {
    return {
      id: movie.id.toString(),
      title: movie.title,
      overview: movie.overview,
      posterPath: movie.poster_path,
      releaseDate: movie.release_date,
      voteAverage: movie.vote_average,
      voteCount: movie.vote_count,
      runtime: movie.runtime,
      genres: movie.genres || [],
      budget: movie.budget,
      revenue: movie.revenue,
      tagline: movie.tagline,
      // Additional fields
      adult: movie.adult,
      backdropPath: movie.backdrop_path,
      belongsToCollection: movie.belongs_to_collection,
      homepage: movie.homepage,
      imdbId: movie.imdb_id,
      originalLanguage: movie.original_language,
      originalTitle: movie.original_title,
      popularity: movie.popularity,
      productionCompanies: movie.production_companies || [],
      productionCountries: movie.production_countries || [],
      spokenLanguages: movie.spoken_languages || [],
      status: movie.status,
      video: movie.video,
    };
  }

  async getPopularMovies(page: number = 1): Promise<MovieListResult> {
    const response = await this.makeRequest<TMDBMovieListResponse>(
      API_ENDPOINTS.MOVIES.POPULAR,
      {
        page,
      },
    );

    return {
      movies: response.results.map(movie => this.mapMovie(movie)),
      totalPages: response.total_pages,
    };
  }

  async getNowPlayingMovies(page: number = 1): Promise<MovieListResult> {
    const response = await this.makeRequest<TMDBMovieListResponse>(
      API_ENDPOINTS.MOVIES.NOW_PLAYING,
      {
        page,
      },
    );

    return {
      movies: response.results.map(movie => this.mapMovie(movie)),
      totalPages: response.total_pages,
    };
  }

  async getUpcomingMovies(page: number = 1): Promise<MovieListResult> {
    const response = await this.makeRequest<TMDBMovieListResponse>(
      API_ENDPOINTS.MOVIES.UPCOMING,
      {
        page,
      },
    );

    return {
      movies: response.results.map(movie => this.mapMovie(movie)),
      totalPages: response.total_pages,
    };
  }

  async searchMovies(
    query: string,
    page: number = 1,
  ): Promise<MovieListResult> {
    if (!query || query.trim().length < 2) {
      throw new Error("Search query must be at least 2 characters long");
    }

    const response = await this.makeRequest<TMDBMovieListResponse>(
      API_ENDPOINTS.MOVIES.SEARCH,
      {
        query,
        page,
      },
    );

    return {
      movies: response.results.map(movie => this.mapMovie(movie)),
      totalPages: response.total_pages,
    };
  }

  async getMovieDetails(movieId: string): Promise<MovieDetails> {
    const response = await this.makeRequest<any>(
      API_ENDPOINTS.MOVIES.DETAILS(movieId),
    );

    return this.mapMovieDetails(response);
  }

  async getSimilarMovies(movieId: string): Promise<Movie[]> {
    const response = await this.makeRequest<{ results: TMDBMovie[] }>(
      API_ENDPOINTS.MOVIES.SIMILAR(movieId),
    );
    return response.results.map(movie => this.mapMovie(movie));
  }

  async getMovieCredits(movieId: string) {
    return this.makeRequest<MovieCredits>(
      API_ENDPOINTS.MOVIES.CREDITS(movieId),
    );
  }

  async getMovieRecommendations(
    movieId: string,
    page: number = 1,
  ): Promise<Movie[]> {
    const response = await this.makeRequest<MovieRecommendationsResponse>(
      API_ENDPOINTS.MOVIES.RECOMMENDATIONS(movieId),
      { page },
    );
    return response.results.map(movie => this.mapMovie(movie));
  }

  // Helper method to get image URL
  getImageUrl(path: string | null, size: string = "w500"): string {
    return buildImageUrl(path, size);
  }

  async getAccountDetails(): Promise<Account> {
    const response = await this.makeRequest<TMDBAccount>(
      API_ENDPOINTS.ACCOUNT.DETAILS,
    );

    return this.mapAccount(response);
  }
}

export const movieService = new MovieService();
