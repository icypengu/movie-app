import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { mmkvStorage } from "./storage";
import { Movie } from "@/types/Movie";

// Types
type MovieCategory = "now-playing" | "upcoming" | "popular";
type SortOrder = "alphabetical" | "rating" | "release-date";
type SortDirection = "ascending" | "descending";

interface UserInfo {
  username: string;
  joinedDate: string;
}

interface MovieState {
  // User Information
  userInfo: UserInfo;
  setUserInfo: (userInfo: UserInfo) => void;

  // Watchlist
  watchlist: Movie[];
  addToWatchlist: (movie: Movie) => void;
  removeFromWatchlist: (movieId: string) => void;
  isInWatchlist: (movieId: string) => boolean;

  // Search History
  searchHistory: string[];
  addToSearchHistory: (query: string) => void;
  clearSearchHistory: () => void;

  // Category Selection
  selectedCategory: MovieCategory;
  setSelectedCategory: (category: MovieCategory) => void;

  // Sort Order
  selectedSortOrder: SortOrder;
  setSelectedSortOrder: (sortOrder: SortOrder) => void;

  // Watchlist Sort
  watchlistSortOrder: SortOrder;
  setWatchlistSortOrder: (sortOrder: SortOrder) => void;
  watchlistSortDirection: SortDirection;
  setWatchlistSortDirection: (direction: SortDirection) => void;
}

export const useMovieStore = create<MovieState>()(
  persist(
    (set, get) => ({
      // User Information
      userInfo: {
        username: "Movie Lover",
        joinedDate: new Date().toISOString(),
      },
      setUserInfo: (userInfo: UserInfo) => set({ userInfo }),

      // Watchlist
      watchlist: [],
      addToWatchlist: (movie: Movie) =>
        set(state => ({
          watchlist: [...state.watchlist, movie],
        })),
      removeFromWatchlist: (movieId: string) =>
        set(state => ({
          watchlist: state.watchlist.filter(movie => movie.id !== movieId),
        })),
      isInWatchlist: (movieId: string) =>
        get().watchlist.some(movie => movie.id === movieId),

      // Search History
      searchHistory: [],
      addToSearchHistory: (query: string) =>
        set(state => ({
          searchHistory: [
            query,
            ...state.searchHistory.filter(item => item !== query),
          ].slice(0, 10),
        })),
      clearSearchHistory: () => set({ searchHistory: [] }),

      // Category Selection
      selectedCategory: "popular",
      setSelectedCategory: (category: MovieCategory) =>
        set({ selectedCategory: category }),

      // Sort Order
      selectedSortOrder: "release-date",
      setSelectedSortOrder: (sortOrder: SortOrder) =>
        set({ selectedSortOrder: sortOrder }),

      // Watchlist Sort
      watchlistSortOrder: "release-date",
      setWatchlistSortOrder: (sortOrder: SortOrder) =>
        set({ watchlistSortOrder: sortOrder }),
      watchlistSortDirection: "descending",
      setWatchlistSortDirection: (direction: SortDirection) =>
        set({ watchlistSortDirection: direction }),
    }),
    {
      name: "movie-store",
      storage: mmkvStorage,
      partialize: state => ({
        userInfo: state.userInfo,
        searchHistory: state.searchHistory,
        selectedCategory: state.selectedCategory,
        selectedSortOrder: state.selectedSortOrder,
        watchlist: state.watchlist,
        watchlistSortOrder: state.watchlistSortOrder,
        watchlistSortDirection: state.watchlistSortDirection,
      }),
    },
  ),
);
