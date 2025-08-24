import { Movie } from "@/types/Movie";

type SortOrder = "alphabetical" | "rating" | "release-date";
type SortDirection = "ascending" | "descending";

export const sortMovies = (
  movies: Movie[],
  sortOrder: SortOrder,
  direction: SortDirection = "descending",
): Movie[] => {
  const sortedMovies = [...movies];

  switch (sortOrder) {
    case "alphabetical":
      return sortedMovies.sort((a, b) => {
        const comparison = a.title.localeCompare(b.title);
        return direction === "ascending" ? comparison : -comparison;
      });

    case "rating":
      return sortedMovies.sort((a, b) => {
        const comparison = (b.voteAverage || 0) - (a.voteAverage || 0);
        return direction === "ascending" ? -comparison : comparison;
      });

    case "release-date":
      return sortedMovies.sort((a, b) => {
        const dateA = new Date(a.releaseDate || "");
        const dateB = new Date(b.releaseDate || "");
        const comparison = dateB.getTime() - dateA.getTime();
        return direction === "ascending" ? -comparison : comparison;
      });

    default:
      return sortedMovies;
  }
};
