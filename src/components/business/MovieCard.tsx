import React from "react";
import { TouchableOpacity } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import { Movie } from "@/types/Movie";
import TurboImage from "react-native-turbo-image";

import { buildImageUrl } from "@/config/ky";
import { Box } from "../layout/Box";
import { Stack } from "../layout/Stack";
import { Typography } from "../ui/Typography";
import { Icon } from "../ui/Icon";

interface MovieCardProps {
  movie: Movie;
  onPress: (movie: Movie) => void;
}

export const MovieCard: React.FC<MovieCardProps> = ({ movie, onPress }) => {
  const { theme } = useUnistyles();

  const imageUrl = buildImageUrl(movie.posterPath);

  const formatDate = (dateString: string) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    return isNaN(date.getTime())
      ? "N/A"
      : date.toLocaleDateString("en-US", {
          day: "numeric",
          month: "long",
          year: "numeric",
        });
  };

  return (
    <TouchableOpacity
      style={[styles.container, { backgroundColor: theme.colors.surface }]}
      onPress={() => onPress(movie)}
      activeOpacity={0.8}
    >
      {/* Left Section - Movie Poster */}
      <TurboImage
        source={{ uri: imageUrl }}
        style={styles.poster}
        resizeMode="cover"
        fadeDuration={0}
        isProgressiveImageRenderingEnabled={false}
      />

      {/* Right Section - Movie Info */}
      <Box style={styles.infoContainer}>
        <Stack direction="vertical" spacing="xs">
          {/* Title */}
          <Typography
            variant="body1"
            weight="bold"
            style={[styles.title, { color: theme.colors.textPrimary }]}
            numberOfLines={2}
          >
            {movie.title}
          </Typography>

          {/* Release Date */}
          <Typography
            variant="body2"
            style={[styles.date, { color: theme.colors.textSecondary }]}
          >
            {formatDate(movie.releaseDate)}
          </Typography>

          {/* Overview */}
          <Typography
            variant="body2"
            style={[{ color: theme.colors.textTertiary }]}
            numberOfLines={3}
          >
            {movie.overview || "No overview available."}
          </Typography>
        </Stack>

        {/* Rating */}
        <Stack direction="horizontal" spacing="xs" align="center">
          <Icon name="Star" size="sm" color={theme.colors.secondary} />
          <Typography
            variant="body2"
            weight="medium"
            style={[styles.rating, { color: theme.colors.secondary }]}
          >
            {movie.voteAverage ? movie.voteAverage.toFixed(1) : "N/A"}
          </Typography>
        </Stack>
      </Box>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create(theme => ({
  container: {
    flexDirection: "row",
    marginHorizontal: theme.spacing.md,
    marginVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.lg,
    shadowColor: theme.colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    overflow: "hidden",
    height: 180,
  },
  poster: {
    width: "30%",
    height: 180,
    borderRadius: theme.borderRadius.lg,
  },
  infoContainer: {
    flex: 1,
    padding: theme.spacing.md,
    justifyContent: "space-between",
    minHeight: 180,
  },
  title: {
    lineHeight: 20,
  },
  date: {
    fontWeight: "500",
  },
  overview: {
    lineHeight: 18,
    flex: 1,
  },
  rating: {
    fontWeight: "600",
  },
}));
