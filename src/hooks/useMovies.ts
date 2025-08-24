import { movieService } from "@/services/MovieService";
import { Account, Movie, MovieDetails, MovieListResult } from "@/types/Movie";
import { useInfiniteQuery, useQuery } from "@tanstack/react-query";

// Hook for popular movies
export const usePopularMovies = () => {
  return useInfiniteQuery<MovieListResult>({
    queryKey: ["popular-movies"],
    queryFn: ({ pageParam = 1 }) =>
      movieService.getPopularMovies(pageParam as number),
    getNextPageParam: (lastPage, allPages) => {
      const nextPage = allPages.length + 1;
      return nextPage <= lastPage.totalPages ? nextPage : undefined;
    },
    initialPageParam: 1,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

// Hook for now playing movies
export const useNowPlayingMovies = () => {
  return useInfiniteQuery<MovieListResult>({
    queryKey: ["now-playing-movies"],
    queryFn: ({ pageParam = 1 }) =>
      movieService.getNowPlayingMovies(pageParam as number),
    getNextPageParam: (lastPage, allPages) => {
      const nextPage = allPages.length + 1;
      return nextPage <= lastPage.totalPages ? nextPage : undefined;
    },
    initialPageParam: 1,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

// Hook for upcoming movies
export const useUpcomingMovies = () => {
  return useInfiniteQuery<MovieListResult>({
    queryKey: ["upcoming-movies"],
    queryFn: ({ pageParam = 1 }) =>
      movieService.getUpcomingMovies(pageParam as number),
    getNextPageParam: (lastPage, allPages) => {
      const nextPage = allPages.length + 1;
      return nextPage <= lastPage.totalPages ? nextPage : undefined;
    },
    initialPageParam: 1,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

// Hook for search movies
export const useSearchMovies = (query: string) => {
  return useInfiniteQuery<MovieListResult>({
    queryKey: ["search-movies", query],
    queryFn: ({ pageParam = 1 }) =>
      movieService.searchMovies(query, pageParam as number),
    getNextPageParam: (lastPage, allPages) => {
      const nextPage = allPages.length + 1;
      return nextPage <= lastPage.totalPages ? nextPage : undefined;
    },
    initialPageParam: 1,
    enabled: query.trim().length >= 2,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

// Hook for movie details
export const useMovieDetails = (movieId: string) => {
  return useQuery<MovieDetails>({
    queryKey: ["movie-details", movieId],
    queryFn: () => movieService.getMovieDetails(movieId),
    enabled: !!movieId,
    staleTime: 10 * 60 * 1000, // 10 minutes
  });
};

// Hook for similar movies
export const useSimilarMovies = (movieId: string) => {
  return useQuery<Movie[]>({
    queryKey: ["similar-movies", movieId],
    queryFn: () => movieService.getSimilarMovies(movieId),
    enabled: !!movieId,
    staleTime: 10 * 60 * 1000, // 10 minutes
  });
};

export const useMovieCredits = (movieId: string) => {
  return useQuery({
    queryKey: ["movieCredits", movieId],
    queryFn: () => movieService.getMovieCredits(movieId),
    enabled: !!movieId,
  });
};

export const useMovieRecommendations = (movieId: string) => {
  return useQuery<Movie[]>({
    queryKey: ["movieRecommendations", movieId],
    queryFn: () => movieService.getMovieRecommendations(movieId, 1),
    enabled: !!movieId,
    staleTime: 10 * 60 * 1000, // 10 minutes
  });
};

// Hook for account details
export const useAccountDetails = () => {
  return useQuery<Account>({
    queryKey: ["account-details"],
    queryFn: () => movieService.getAccountDetails(),
    staleTime: 30 * 60 * 1000, // 30 minutes
    retry: 1, // Only retry once for account details
  });
};
