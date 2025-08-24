import React, { useMemo, useEffect } from "react";
import {
  FlatList,
  Image,
  ScrollView,
  TouchableOpacity,
  View,
} from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";

import {
  CastMemberCard,
  MovieCard,
  HorizontalMovieCard,
} from "@/components/business";
import { Box, SafeAreaBox, Stack } from "@/components/layout";
import { Button, Typography } from "@/components/ui";
import { Icon } from "@/components/ui/Icon";
import { buildImageUrl } from "@/config/ky";
import { useDimensions } from "@/hooks";
import {
  useMovieCredits,
  useMovieDetails,
  useMovieRecommendations,
  useSimilarMovies,
} from "@/hooks/useMovies";
import { useMovieStore } from "@/store";
import { Movie } from "@/types/Movie";
import { showToast, toastMessages } from "@/utils";

interface MovieDetailsScreenProps {
  navigation: any;
  route: any;
}

export const MovieDetailsScreen: React.FC<MovieDetailsScreenProps> = ({
  navigation,
  route,
}) => {
  const { theme } = useUnistyles();
  const { isCompact } = useDimensions();
  const { movieId } = route.params;

  // API hooks
  const { data: movie, isLoading, error } = useMovieDetails(movieId);
  const { data: similarMoviesList = [], isError: similarError } =
    useSimilarMovies(movieId);
  const { data: credits, isError: creditsError } = useMovieCredits(movieId);
  const { data: recommendations, isError: recommendationsError } =
    useMovieRecommendations(movieId);

  // Store hooks
  const { isInWatchlist, addToWatchlist, removeFromWatchlist } =
    useMovieStore();

  // Memoized computed values
  const posterUrl = useMemo(
    () => buildImageUrl(movie?.posterPath || null),
    [movie?.posterPath],
  );

  const directors = useMemo(
    () => credits?.crew?.filter(member => member.job === "Director") || [],
    [credits?.crew],
  );

  const writers = useMemo(
    () =>
      credits?.crew?.filter(
        member =>
          member.job === "Writer" ||
          member.job === "Screenplay" ||
          member.job === "Story",
      ) || [],
    [credits?.crew],
  );

  const castMembers = useMemo(
    () => credits?.cast?.slice(0, 10) || [],
    [credits?.cast],
  );

  const recommendedMovies = useMemo(
    () => recommendations || [],
    [recommendations],
  );

  // Event handlers
  const handleMoviePress = (movie: Movie) => {
    navigation.navigate("MovieDetails", { movieId: movie.id });
  };

  const handleWatchlistPress = () => {
    if (movie) {
      if (isInWatchlist(movie.id)) {
        removeFromWatchlist(movie.id);
      } else {
        addToWatchlist(movie);
      }
    }
  };

  // Error handling
  useEffect(() => {
    if (error) {
      showToast.error(toastMessages.movieNotFound, "Failed to Load Movie");
    }
  }, [error]);

  useEffect(() => {
    if (similarError) {
      showToast.error(
        toastMessages.loadingError,
        "Failed to Load Similar Movies",
      );
    }
  }, [similarError]);

  useEffect(() => {
    if (creditsError) {
      showToast.error(toastMessages.loadingError, "Failed to Load Credits");
    }
  }, [creditsError]);

  useEffect(() => {
    if (recommendationsError) {
      showToast.error(
        toastMessages.loadingError,
        "Failed to Load Recommendations",
      );
    }
  }, [recommendationsError]);

  // Utility functions
  const formatYear = (dateString: string) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    return isNaN(date.getTime()) ? "N/A" : date.getFullYear();
  };

  const formatRuntime = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  const getRating = (adult: boolean) => (adult ? "R" : "PG-13");

  // Loading state
  if (isLoading) {
    return (
      <SafeAreaBox
        edges={["top", "left", "right"]}
        backgroundColor={theme.colors.background}
      >
        <Box flex={1} alignItems="center" justifyContent="center" padding="xl">
          <Typography variant="h4" weight="bold">
            Loading...
          </Typography>
        </Box>
      </SafeAreaBox>
    );
  }

  // Error state
  if (error || !movie) {
    return (
      <SafeAreaBox
        edges={["top", "left", "right"]}
        backgroundColor={theme.colors.background}
      >
        <Box flex={1} alignItems="center" justifyContent="center" padding="xl">
          <Typography variant="h4" weight="bold">
            Error loading movie details
          </Typography>
        </Box>
      </SafeAreaBox>
    );
  }

  // Render helpers
  const renderInfoRow = (label: string, value: string | number) => (
    <Box flexDirection="row" justifyContent="space-between">
      <Typography variant="body2" color="secondary">
        {label}
      </Typography>
      <Typography variant="body2" weight="semibold">
        {value}
      </Typography>
    </Box>
  );

  const renderMovieCard = (movie: Movie, index: number) => (
    <HorizontalMovieCard
      key={`${movie.id}-${index}`}
      movie={movie}
      onPress={handleMoviePress}
    />
  );

  return (
    <SafeAreaBox edges={["top", "left", "right"]}>
      <Box style={styles.header}>
        <Stack direction="horizontal" justify="space-between" align="center">
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Icon name="ArrowLeft" size="lg" color={theme.colors.textPrimary} />
          </TouchableOpacity>
          <Typography
            variant={isCompact ? "h5" : "h4"}
            weight="bold"
            style={{
              color: theme.colors.textPrimary,
              flex: 1,
              textAlign: "center",
            }}
            numberOfLines={1}
          >
            {movie.title}
          </Typography>
          <Box style={{ width: 24 }} />
        </Stack>
      </Box>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Main Content */}
        <View style={styles.content}>
          {/* Movie Info Section */}
          <Box style={styles.movieInfoSection}>
            {/* Poster and Details Row */}
            <Stack direction="horizontal" spacing="lg">
              {/* Movie Poster */}
              <Image
                source={{ uri: posterUrl }}
                style={styles.poster}
                resizeMode="cover"
              />

              {/* Movie Details */}
              <Box flex={1}>
                <Stack direction="vertical" spacing="md">
                  {/* Rating Badge */}
                  <Box
                    style={[
                      styles.ratingBadge,
                      { backgroundColor: theme.colors.surface },
                    ]}
                  >
                    <Typography
                      variant="caption"
                      weight="bold"
                      style={{ color: theme.colors.textPrimary }}
                    >
                      {getRating(movie.adult)}
                    </Typography>
                  </Box>

                  {/* Basic Info */}
                  <Stack direction="vertical" spacing="xs">
                    <Typography variant="body2" color="secondary">
                      {new Date(movie.releaseDate).toLocaleDateString()} •{" "}
                      {formatRuntime(movie.runtime)}
                    </Typography>
                    <Typography variant="body2" color="secondary">
                      {movie.genres?.map(genre => genre.name).join(", ")}
                    </Typography>
                    <Typography variant="body2" color="secondary">
                      Status: {movie.status}
                    </Typography>
                    <Typography variant="body2" color="secondary">
                      Original Language: {movie.originalLanguage?.toUpperCase()}
                    </Typography>
                  </Stack>
                </Stack>
              </Box>
            </Stack>

            {/* User Score and Crew */}
            <Stack
              direction="horizontal"
              spacing="xl"
              style={styles.scoreCrewSection}
            >
              {/* User Score */}
              <Box alignItems="center">
                <Box
                  style={[
                    styles.scoreCircle,
                    { borderColor: theme.colors.primary },
                  ]}
                >
                  <Typography variant="h5" weight="bold">
                    {movie.voteAverage
                      ? Math.round(movie.voteAverage * 10)
                      : "N/A"}
                  </Typography>
                </Box>
                <Typography
                  variant="caption"
                  color="secondary"
                  style={{ marginTop: theme.spacing.xs }}
                >
                  User Score
                </Typography>
              </Box>

              {/* Crew */}
              <Box style={styles.crewContainer}>
                <Stack direction="vertical" spacing="sm">
                  {directors.map(director => (
                    <Box key={director.creditId}>
                      <Typography variant="body2" weight="semibold">
                        {director.name}
                      </Typography>
                      <Typography variant="caption" color="secondary">
                        Director{directors.length > 1 ? ", Writer" : ""}
                      </Typography>
                    </Box>
                  ))}
                  {writers.slice(0, 2).map(writer => (
                    <Box key={writer.creditId}>
                      <Typography variant="body2" weight="semibold">
                        {writer.name}
                      </Typography>
                      <Typography variant="caption" color="secondary">
                        {writer.job}
                      </Typography>
                    </Box>
                  ))}
                </Stack>
              </Box>
            </Stack>

            {/* Tagline */}
            {movie.tagline && (
              <Typography
                variant="body1"
                style={[styles.tagline, { color: theme.colors.textPrimary }]}
              >
                "{movie.tagline}"
              </Typography>
            )}
          </Box>

          {/* Overview Section */}
          <Box style={styles.overviewSection}>
            <Typography
              variant="h5"
              weight="bold"
              style={{ marginBottom: theme.spacing.md }}
            >
              Overview
            </Typography>
            <Typography variant="body1" style={{ lineHeight: 24 }}>
              {movie.overview || "No overview available."}
            </Typography>
          </Box>

          {/* Cast Members */}
          {castMembers.length > 0 && (
            <Box style={styles.castSection}>
              <Typography
                variant="h5"
                weight="bold"
                style={{ marginBottom: theme.spacing.md }}
              >
                Cast Members
              </Typography>
              <FlatList
                data={castMembers}
                horizontal
                showsHorizontalScrollIndicator={false}
                renderItem={({ item, index }) => (
                  <CastMemberCard
                    key={`${item.creditId}-${index}`}
                    castMember={item}
                  />
                )}
                keyExtractor={(item, index) => `${item.creditId}-${index}`}
              />
            </Box>
          )}

          {/* Similar Movies */}
          {similarMoviesList.length > 0 && (
            <Box style={styles.similarSection}>
              <Typography
                variant="h5"
                weight="bold"
                style={{ marginBottom: theme.spacing.md }}
              >
                Similar Movies
              </Typography>
              <FlatList
                data={similarMoviesList}
                horizontal
                showsHorizontalScrollIndicator={false}
                renderItem={({ item, index }) => renderMovieCard(item, index)}
                keyExtractor={(item, index) => `${item.id}-${index}`}
              />
            </Box>
          )}

          {/* Recommended Movies */}
          {recommendedMovies.length > 0 && (
            <Box style={styles.recommendedSection}>
              <Typography
                variant="h5"
                weight="bold"
                style={{ marginBottom: theme.spacing.md }}
              >
                Recommended Movies
              </Typography>
              <FlatList
                data={recommendedMovies}
                horizontal
                showsHorizontalScrollIndicator={false}
                renderItem={({ item, index }) => renderMovieCard(item, index)}
                keyExtractor={(item, index) => `${item.id}-${index}`}
              />
            </Box>
          )}
        </View>

        {/* Action Button */}
        <Box style={styles.actionButtonContainer}>
          <Button
            variant="primary"
            size="lg"
            title={
              isInWatchlist(movie.id) ? "In Watchlist" : "Add To Watchlist"
            }
            leftIcon={
              <Icon
                name="Bookmark"
                size="sm"
                color={theme.colors.textInverse}
              />
            }
            onPress={handleWatchlistPress}
            style={styles.watchlistButton}
          />
        </Box>
      </ScrollView>
    </SafeAreaBox>
  );
};

const styles = StyleSheet.create(theme => ({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  content: {
    padding: theme.spacing.lg,
  },
  movieInfoSection: {
    marginBottom: theme.spacing.xl,
  },
  poster: {
    width: 180,
    height: 250,
    borderRadius: theme.borderRadius.md,
  },
  detailsContainer: {
    flex: 1,
    justifyContent: "space-between",
  },
  ratingBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.borderRadius.sm,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  scoreCrewSection: {
    marginTop: theme.spacing.lg,
    alignItems: "flex-start",
  },
  scoreCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: theme.colors.surface,
    borderWidth: 3,
    justifyContent: "center",
    alignItems: "center",
  },
  crewContainer: {
    flex: 1,
  },
  tagline: {
    fontStyle: "italic",
    marginTop: theme.spacing.lg,
    textAlign: "center",
  },
  overviewSection: {
    marginBottom: theme.spacing.xl,
  },
  castSection: {
    marginBottom: theme.spacing.xl,
  },
  similarSection: {
    marginBottom: theme.spacing.xl,
  },
  recommendedSection: {
    marginBottom: theme.spacing.xl,
  },
  actionButtonContainer: {
    padding: theme.spacing.lg,
    paddingBottom: theme.spacing.xl,
  },
  watchlistButton: {
    width: "100%",
  },
}));
