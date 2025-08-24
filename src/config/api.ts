// TMDB API Configuration
export const API_CONFIG = {
  TMDB: {
    READ_ACCESS_TOKEN:
      process.env.TMDB_READ_ACCESS_TOKEN || process.env.TMDB_API_KEY || "",
    BASE_URL: process.env.TMDB_BASE_URL || "https://api.themoviedb.org/3",
    IMAGE_BASE_URL:
      process.env.TMDB_IMAGE_BASE_URL || "https://image.tmdb.org/t/p/w500",
    PLACEHOLDER_IMAGE:
      "https://via.placeholder.com/300x450/cccccc/666666?text=No+Image",
  },
  REQUEST: {
    TIMEOUT: 10000,
    RETRY_ATTEMPTS: 3,
    STALE_TIME: 5 * 60 * 1000, // 5 minutes
  },
} as const;

// API Endpoints (no leading slashes when using prefixUrl)
export const API_ENDPOINTS = {
  MOVIES: {
    POPULAR: "movie/popular",
    NOW_PLAYING: "movie/now_playing",
    UPCOMING: "movie/upcoming",
    SEARCH: "search/movie",
    DETAILS: (id: string) => `movie/${id}`,
    CREDITS: (id: string) => `movie/${id}/credits`,
    RECOMMENDATIONS: (id: string) => `movie/${id}/recommendations`,
    SIMILAR: (id: string) => `movie/${id}/similar`,
  },
  ACCOUNT: {
    DETAILS: "account",
  },
} as const;

// Validate required environment variables
if (!API_CONFIG.TMDB.READ_ACCESS_TOKEN) {
  console.warn(
    "⚠️  TMDB Read Access Token is not set. Please add your TMDB Read Access Token to the .env file.",
  );
} else {
  console.log("✅ TMDB Read Access Token is configured");
}

// Environment Configuration
export const ENV_CONFIG = {
  IS_DEVELOPMENT: __DEV__,
  IS_PRODUCTION: !__DEV__,
} as const;
