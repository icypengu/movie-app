import ky from "ky";
import { API_CONFIG } from "./api";

// Create a custom ky instance with interceptors
export const apiClient = ky.create({
  prefixUrl: API_CONFIG.TMDB.BASE_URL,
  timeout: API_CONFIG.REQUEST.TIMEOUT,
  retry: {
    limit: API_CONFIG.REQUEST.RETRY_ATTEMPTS,
    methods: ["get", "post", "put", "delete"],
    statusCodes: [408, 413, 429, 500, 502, 503, 504],
  },
  hooks: {
    beforeRequest: [
      request => {
        // Add Read Access Token to all requests using Authorization header (v4 auth)
        const url = new URL(request.url);

        // Create new request with Authorization header
        const newRequest = new Request(url.toString(), {
          method: request.method,
          headers: {
            ...Object.fromEntries(request.headers.entries()),
            Authorization: `Bearer ${API_CONFIG.TMDB.READ_ACCESS_TOKEN}`,
            "Content-Type": "application/json",
          },
        });

        return newRequest;
      },
    ],
    beforeRetry: [
      ({ request, options, error, retryCount }) => {
        console.log(
          `🔄 Retrying request (${retryCount}/${API_CONFIG.REQUEST.RETRY_ATTEMPTS}): ${request.url}`,
        );
      },
    ],
    afterResponse: [
      async (request, options, response) => {
        // Check for API errors in response body
        if (response.status >= 400) {
          const errorData = (await response.json().catch(() => ({}))) as any;
          throw new Error(
            errorData.status_message ||
              `HTTP ${response.status}: ${response.statusText}`,
          );
        }

        return response;
      },
    ],
  },
});

// Helper function to handle API errors
export const handleApiError = (error: any): string => {
  if (error instanceof Error) {
    // Check for specific API error messages
    if (error.message.includes("API request failed")) {
      return "Network error. Please check your connection.";
    }
    if (error.message.includes("401")) {
      return "Invalid Read Access Token. Please check your configuration.";
    }
    if (error.message.includes("429")) {
      return "Too many requests. Please try again later.";
    }
    if (error.message.includes("404")) {
      return "Resource not found.";
    }
    return error.message;
  }
  return "An unexpected error occurred.";
};

// Helper function to validate Read Access Token
export const validateApiKey = (): boolean => {
  if (
    !API_CONFIG.TMDB.READ_ACCESS_TOKEN ||
    API_CONFIG.TMDB.READ_ACCESS_TOKEN === "your_tmdb_api_key_here"
  ) {
    console.error("❌ TMDB Read Access Token is not configured properly");
    return false;
  }
  return true;
};

// Helper function to build image URL
export const buildImageUrl = (
  path: string | null,
  size: string = "w500",
): string => {
  if (!path) {
    return API_CONFIG.TMDB.PLACEHOLDER_IMAGE;
  }
  return `https://image.tmdb.org/t/p/${size}${path}`;
};
