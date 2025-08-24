import React, { useState } from "react";
import { Image, Modal, RefreshControl, TouchableOpacity } from "react-native";
import { useUnistyles } from "react-native-unistyles";
import { FlashList } from "@shopify/flash-list";
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";

import { MovieCard } from "@/components/business/MovieCard";
import { Box, SafeAreaBox, Stack } from "@/components/layout";
import { Typography } from "@/components/ui";
import { Icon } from "@/components/ui/Icon";
import { buildImageUrl } from "@/config/ky";
import { useAccountDetails } from "@/hooks/useMovies";
import { useMovieStore } from "@/store";
import { Movie } from "@/types/Movie";
import { RootStackParamList } from "@/types/navigation";
import { sortMovies } from "@/utils/sortMovies";

type WatchlistScreenNavigationProp = StackNavigationProp<RootStackParamList>;

type SortOrder = "alphabetical" | "rating" | "release-date";
type SortDirection = "ascending" | "descending";

const SORT_OPTIONS = [
  { key: "alphabetical", label: "Alphabetical" },
  { key: "rating", label: "By Rating" },
  { key: "release-date", label: "By Release Date" },
] as const;

export const WatchlistScreen: React.FC = () => {
  const { theme } = useUnistyles();
  const navigation = useNavigation<WatchlistScreenNavigationProp>();
  const {
    watchlist,
    removeFromWatchlist,
    userInfo,
    watchlistSortOrder,
    setWatchlistSortOrder,
    watchlistSortDirection,
    setWatchlistSortDirection,
  } = useMovieStore();

  const { data: account, isLoading: accountLoading } = useAccountDetails();

  const [showSortModal, setShowSortModal] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleMoviePress = (movie: Movie) => {
    navigation.navigate("MovieDetails", { movieId: movie.id });
  };

  const handleRemoveMovie = (movieId: string) => {
    removeFromWatchlist(movieId);
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    // Simulate refresh - in a real app, you might refetch data
    setTimeout(() => setIsRefreshing(false), 1000);
  };

  const formatJoinedDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const removeButtonStyle = {
    position: "absolute" as const,
    top: theme.spacing.md,
    right: theme.spacing.lg,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    justifyContent: "center" as const,
    alignItems: "center" as const,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
    zIndex: 1,
  };

  const renderMovieItem = ({ item, index }: { item: Movie; index: number }) => (
    <Box key={`${item.id}-${index}`} marginBottom="lg">
      <MovieCard movie={item} onPress={handleMoviePress} />
      {/* Remove Button */}
      <TouchableOpacity
        style={removeButtonStyle}
        onPress={() => handleRemoveMovie(item.id)}
        activeOpacity={0.8}
      >
        <Icon name="X" size="sm" color="#FFFFFF" />
      </TouchableOpacity>
    </Box>
  );

  // Sort the watchlist based on current sort settings
  const sortedWatchlist = sortMovies(
    watchlist,
    watchlistSortOrder,
    watchlistSortDirection,
  );

  // Helper functions for profile rendering
  const renderAvatar = (account: any) => {
    if (account.avatar.tmdbPath) {
      return (
        <Image
          source={{
            uri: buildImageUrl(account.avatar.tmdbPath, "w92"),
          }}
          style={{
            width: 60,
            height: 60,
            borderRadius: 30,
          }}
          resizeMode="cover"
        />
      );
    }

    const displayName = account.name || account.username;
    return (
      <Box
        width={60}
        height={60}
        borderRadius={30}
        backgroundColor={theme.colors.primary}
        justifyContent="center"
        alignItems="center"
      >
        <Typography variant="h5" weight="bold" color="inverse">
          {displayName.charAt(0).toUpperCase()}
        </Typography>
      </Box>
    );
  };

  const renderProfileInfo = (account: any) => (
    <Stack direction="vertical" spacing="xs">
      <Typography variant="h5" weight="bold" color="primary">
        {account.name || account.username}
      </Typography>
      <Typography variant="body2" color="secondary">
        Member since {formatJoinedDate(userInfo.joinedDate)}
      </Typography>
    </Stack>
  );

  const renderLoadingAvatar = () => (
    <Box alignItems="center">
      <Box
        width={60}
        height={60}
        borderRadius={30}
        backgroundColor={theme.colors.surface}
        justifyContent="center"
        alignItems="center"
        borderWidth={1}
        borderColor={theme.colors.border}
      >
        <Icon name="User" size="lg" color={theme.colors.textSecondary} />
      </Box>
      <Typography variant="body2" color="secondary">
        Loading...
      </Typography>
    </Box>
  );

  const renderFallbackAvatar = () => (
    <Stack direction="horizontal" spacing="md" align="center">
      <Box
        width={60}
        height={60}
        borderRadius={30}
        backgroundColor={theme.colors.primary}
        justifyContent="center"
        alignItems="center"
      >
        <Typography variant="h5" weight="bold" color="inverse">
          {userInfo.username.charAt(0).toUpperCase()}
        </Typography>
      </Box>
      <Stack direction="vertical" spacing="xs">
        <Typography variant="h5" weight="bold" color="primary">
          {userInfo.username}
        </Typography>
        <Typography variant="body2" color="secondary">
          Member since {formatJoinedDate(userInfo.joinedDate)}
        </Typography>
      </Stack>
    </Stack>
  );

  const renderEmptyState = () => (
    <Box flex={1} justifyContent="center" alignItems="center" padding="xl">
      <Icon
        name="Bookmark"
        size="xxxl"
        color={theme.colors.textTertiary}
        style={{ marginBottom: theme.spacing.lg }}
      />
      <Typography
        variant="h4"
        weight="bold"
        color="primary"
        style={{ textAlign: "center", marginBottom: theme.spacing.sm }}
      >
        Your Watchlist is Empty
      </Typography>
      <Typography
        variant="body1"
        color="secondary"
        style={{ textAlign: "center" }}
      >
        Add movies to your watchlist to see them here
      </Typography>
    </Box>
  );

  const renderHeader = () => (
    <Box
      flexDirection="row"
      alignItems="center"
      paddingHorizontal="lg"
      paddingVertical="md"
      backgroundColor={theme.colors.surface}
      style={{
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.border,
      }}
    >
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Icon name="ArrowLeft" size="lg" color={theme.colors.textPrimary} />
      </TouchableOpacity>

      {/* Profile Section */}
      <Box flex={1} alignItems="center" marginLeft="md">
        {accountLoading ? (
          renderLoadingAvatar()
        ) : account ? (
          <Stack direction="horizontal" spacing="md" align="center">
            {renderAvatar(account)}
            {renderProfileInfo(account)}
          </Stack>
        ) : (
          renderFallbackAvatar()
        )}
      </Box>
    </Box>
  );

  const renderWatchlistControls = () => (
    <Box
      paddingHorizontal="lg"
      paddingVertical="md"
      backgroundColor={theme.colors.background}
    >
      <Typography variant="h4" weight="bold" color="primary">
        My Watchlist
      </Typography>

      <Box
        flexDirection="row"
        justifyContent="space-between"
        alignItems="center"
        marginTop="md"
      >
        <Stack direction="horizontal" spacing="md" align="center">
          <Typography variant="body2" color="secondary">
            Filter by:
          </Typography>
          <TouchableOpacity
            onPress={() => setShowSortModal(true)}
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: theme.spacing.xs,
              paddingHorizontal: theme.spacing.sm,
              paddingVertical: theme.spacing.xs,
              borderRadius: theme.borderRadius.sm,
              backgroundColor: theme.colors.surface,
            }}
          >
            <Typography variant="body2" weight="medium" color="primary">
              {SORT_OPTIONS.find(option => option.key === watchlistSortOrder)
                ?.label || "Rating"}
            </Typography>
            <Icon name="ChevronDown" size="sm" color={theme.colors.primary} />
          </TouchableOpacity>
        </Stack>

        <Stack direction="horizontal" spacing="sm" align="center">
          <Typography variant="body2" color="secondary">
            Order:
          </Typography>
          <TouchableOpacity
            onPress={() =>
              setWatchlistSortDirection(
                watchlistSortDirection === "ascending"
                  ? "descending"
                  : "ascending",
              )
            }
            style={{
              padding: theme.spacing.sm,
              borderRadius: theme.borderRadius.sm,
              backgroundColor: theme.colors.surface,
              borderWidth: 1,
              borderColor: theme.colors.border,
            }}
          >
            <Icon
              name={
                watchlistSortDirection === "ascending" ? "ArrowUp" : "ArrowDown"
              }
              size="sm"
              color={theme.colors.primary}
            />
          </TouchableOpacity>
        </Stack>
      </Box>
    </Box>
  );

  const renderSortModal = () => (
    <Modal
      visible={showSortModal}
      transparent
      animationType="fade"
      onRequestClose={() => setShowSortModal(false)}
    >
      <TouchableOpacity
        style={{
          flex: 1,
          backgroundColor: "rgba(0, 0, 0, 0.6)",
          justifyContent: "center",
          alignItems: "center",
          padding: theme.spacing.lg,
        }}
        activeOpacity={1}
        onPress={() => setShowSortModal(false)}
      >
        <Box
          padding="xl"
          borderRadius="lg"
          backgroundColor={theme.colors.surface}
          style={{
            minWidth: 300,
            maxWidth: 350,
            shadowColor: theme.colors.textPrimary,
            shadowOffset: { width: 0, height: 10 },
            shadowOpacity: 0.25,
            shadowRadius: 20,
            elevation: 10,
          }}
        >
          <Typography
            variant="h5"
            weight="bold"
            color="primary"
            style={{
              textAlign: "center",
              marginBottom: theme.spacing.lg,
            }}
          >
            Sort by
          </Typography>

          <Stack direction="vertical" spacing="sm">
            {SORT_OPTIONS.map(option => (
              <TouchableOpacity
                key={option.key}
                style={{
                  paddingVertical: theme.spacing.md,
                  paddingHorizontal: theme.spacing.lg,
                  borderRadius: theme.borderRadius.md,
                  borderWidth: 1,
                  alignItems: "center",
                  marginBottom: theme.spacing.sm,
                  shadowColor: theme.colors.textPrimary,
                  shadowOffset: { width: 0, height: 1 },
                  shadowOpacity: 0.05,
                  shadowRadius: 2,
                  elevation: 1,
                  backgroundColor:
                    watchlistSortOrder === option.key
                      ? theme.colors.primary
                      : theme.colors.background,
                  borderColor:
                    watchlistSortOrder === option.key
                      ? theme.colors.primary
                      : theme.colors.border,
                }}
                onPress={() => {
                  setWatchlistSortOrder(option.key as SortOrder);
                  setShowSortModal(false);
                }}
              >
                <Typography
                  variant="body1"
                  weight="medium"
                  color={
                    watchlistSortOrder === option.key ? "inverse" : "primary"
                  }
                >
                  {option.label}
                </Typography>
              </TouchableOpacity>
            ))}
          </Stack>
        </Box>
      </TouchableOpacity>
    </Modal>
  );

  if (watchlist.length === 0) {
    return (
      <SafeAreaBox
        edges={["top", "left", "right"]}
        backgroundColor={theme.colors.background}
      >
        <Box flex={1} backgroundColor={theme.colors.background}>
          {renderHeader()}
          {renderWatchlistControls()}
          {renderEmptyState()}
        </Box>
      </SafeAreaBox>
    );
  }

  return (
    <SafeAreaBox
      edges={["top", "left", "right"]}
      backgroundColor={theme.colors.background}
    >
      <Box flex={1} backgroundColor={theme.colors.background}>
        {renderHeader()}
        {renderWatchlistControls()}

        {/* Movie List */}
        <Box flex={1}>
          <FlashList
            data={sortedWatchlist}
            renderItem={renderMovieItem}
            keyExtractor={(item, index) => `${item.id}-${index}`}
            numColumns={1}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{
              paddingHorizontal: theme.spacing.sm,
              paddingBottom: theme.spacing.xl,
            }}
            refreshControl={
              <RefreshControl
                refreshing={isRefreshing}
                onRefresh={handleRefresh}
                tintColor={theme.colors.primary}
              />
            }
          />
        </Box>

        {renderSortModal()}
      </Box>
    </SafeAreaBox>
  );
};
