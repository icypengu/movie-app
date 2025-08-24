import React from "react";
import { TouchableOpacity, Image } from "react-native";
import { useUnistyles } from "react-native-unistyles";
import { Movie } from "@/types/Movie";
import { buildImageUrl } from "@/config/ky";
import { Box, Stack } from "@/components/layout";
import { Typography } from "@/components/ui";
import { Icon } from "@/components/ui/Icon";

interface HorizontalMovieCardProps {
  movie: Movie;
  onPress: (movie: Movie) => void;
}

export const HorizontalMovieCard: React.FC<HorizontalMovieCardProps> = ({
  movie,
  onPress,
}) => {
  const { theme } = useUnistyles();

  const imageUrl = buildImageUrl(movie.posterPath, "w185");

  const formatYear = (dateString: string) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    return isNaN(date.getTime()) ? "N/A" : date.getFullYear();
  };

  return (
    <TouchableOpacity
      style={{
        width: 140,
        marginRight: theme.spacing.md,
        borderRadius: theme.borderRadius.lg,
        backgroundColor: theme.colors.surface,
        shadowColor: theme.colors.shadow,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
        overflow: "hidden",
      }}
      onPress={() => onPress(movie)}
      activeOpacity={0.8}
    >
      {/* Movie Poster */}
      <Image
        source={{ uri: imageUrl }}
        style={{
          width: "100%",
          height: 200,
          borderTopLeftRadius: theme.borderRadius.lg,
          borderTopRightRadius: theme.borderRadius.lg,
          backgroundColor: theme.colors.surface,
        }}
        resizeMode="cover"
        onError={() => {
          // Image failed to load, but we keep the placeholder background
        }}
      />

      {/* Movie Info */}
      <Box padding="sm">
        <Stack direction="vertical" spacing="xs">
          {/* Title */}
          <Typography
            variant="body2"
            weight="bold"
            style={{ color: theme.colors.textPrimary }}
            numberOfLines={2}
          >
            {movie.title}
          </Typography>

          {/* Year and Rating */}
          <Stack direction="horizontal" spacing="sm" align="center">
            <Typography
              variant="caption"
              style={{ color: theme.colors.textSecondary }}
            >
              {formatYear(movie.releaseDate)}
            </Typography>
            <Stack direction="horizontal" spacing="xs" align="center">
              <Icon name="Star" size="xs" color={theme.colors.secondary} />
              <Typography
                variant="caption"
                weight="medium"
                style={{ color: theme.colors.secondary }}
              >
                {movie.voteAverage ? movie.voteAverage.toFixed(1) : "N/A"}
              </Typography>
            </Stack>
          </Stack>
        </Stack>
      </Box>
    </TouchableOpacity>
  );
};
