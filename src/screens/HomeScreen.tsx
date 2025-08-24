import React, { useEffect, useState, useMemo } from "react";
import {
  ActivityIndicator,
  FlatList,
  Modal,
  RefreshControl,
  TouchableOpacity,
} from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";

import { MovieCard } from "@/components/business";
import { SafeAreaBox, Stack, Box } from "@/components/layout";
import { Button, Input, Typography } from "@/components/ui";
import { Icon } from "@/components/ui/Icon";
import { useDimensions } from "@/hooks";
import {
  useNowPlayingMovies,
  usePopularMovies,
  useSearchMovies,
  useUpcomingMovies,
} from "@/hooks/useMovies";
import { useMovieStore } from "@/store";
import { Movie } from "@/types/Movie";
import { RootStackParamList } from "@/types/navigation";
import { sortMovies } from "@/utils/sortMovies";
import { showToast, toastMessages } from "@/utils";

// Types
type HomeScreenNavigationProp = StackNavigationProp<RootStackParamList>;
type MovieCategory = "now-playing" | "upcoming" | "popular";
type SortOrder = "alphabetical" | "rating" | "release-date";

// Constants
const CATEGORIES = [
  { key: "now-playing", label: "Now Playing" },
  { key: "upcoming", label: "Upcoming" },
  { key: "popular", label: "Popular" },
] as const;

const SORT_OPTIONS = [
  { key: "alphabetical", label: "Alphabetical" },
  { key: "rating", label: "By Rating" },
  { key: "release-date", label: "By Release Date" },
] as const;

export const HomeScreen: React.FC = () => {
  // Navigation
  const navigation = useNavigation<HomeScreenNavigationProp>();

  // Local state
  const [searchQuery, setSearchQuery] = useState("");
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [showSortModal, setShowSortModal] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  // Refs - removed loadMoreRef for faster scrolling

  // Hooks
  const { theme } = useUnistyles();
  const { isCompact } = useDimensions();
  const {
    addToSearchHistory,
    selectedCategory,
    setSelectedCategory,
    selectedSortOrder,
    setSelectedSortOrder,
  } = useMovieStore();

  // API hooks
  const popularMovies = usePopularMovies();
  const nowPlayingMovies = useNowPlayingMovies();
  const upcomingMovies = useUpcomingMovies();
  const searchMovies = useSearchMovies(searchQuery);

  // Computed values
  const getActiveQuery = () => {
    if (searchQuery.trim()) {
      return searchMovies;
    }

    switch (selectedCategory) {
      case "now-playing":
        return nowPlayingMovies;
      case "upcoming":
        return upcomingMovies;
      case "popular":
      default:
        return popularMovies;
    }
  };

  const activeQuery = getActiveQuery();

  // Use useMemo to prevent unnecessary re-sorting and ensure data consistency
  const movies = useMemo(() => {
    const rawMovies =
      activeQuery.data?.pages.flatMap(page => page.movies) || [];
    return sortMovies(rawMovies, selectedSortOrder);
  }, [activeQuery.data?.pages, selectedSortOrder]);

  const selectedCategoryLabel =
    CATEGORIES.find(cat => cat.key === selectedCategory)?.label || "Popular";
  const selectedSortLabel =
    SORT_OPTIONS.find(sort => sort.key === selectedSortOrder)?.label ||
    "By Release Date";

  // Event handlers
  const handleMoviePress = (movie: Movie) => {
    navigation.navigate("MovieDetails", { movieId: movie.id });
  };

  const handleSearch = () => {
    if (searchQuery.trim()) {
      setIsSearching(true);
      addToSearchHistory(searchQuery);
    }
  };

  const handleClearSearch = () => {
    setSearchQuery("");
    setIsSearching(false);
  };

  const handleCategorySelect = (category: MovieCategory) => {
    setSelectedCategory(category);
    setShowCategoryModal(false);
    setSearchQuery("");
    setIsSearching(false);
  };

  const handleSortSelect = (sortOrder: SortOrder) => {
    setSelectedSortOrder(sortOrder);
    setShowSortModal(false);
  };

  const handleLoadMore = () => {
    if (activeQuery.hasNextPage && !activeQuery.isFetchingNextPage) {
      // Remove debouncing for fast scrolling
      activeQuery.fetchNextPage();
    }
  };

  const handleScroll = (event: any) => {
    const { contentOffset, contentSize, layoutMeasurement } = event.nativeEvent;
    const paddingToBottom = 100; // Increased padding for earlier trigger
    const isCloseToBottom =
      contentOffset.y + layoutMeasurement.height >=
      contentSize.height - paddingToBottom;

    if (
      isCloseToBottom &&
      activeQuery.hasNextPage &&
      !activeQuery.isFetchingNextPage
    ) {
      handleLoadMore();
    }
  };

  const handleRefresh = () => {
    activeQuery.refetch();
  };

  // Effects
  useEffect(() => {
    if (activeQuery.isError) {
      showToast.error(toastMessages.loadingError, "Failed to Load Movies");
    }
  }, [activeQuery.isError]);

  // Render helpers
  const renderDropdownButton = (
    icon: "Grid" | "Filter",
    label: string,
    onPress: () => void,
  ) => (
    <TouchableOpacity style={styles.dropdownButton} onPress={onPress}>
      <Stack direction="horizontal" justify="space-between" align="center">
        <Stack direction="horizontal" align="center" spacing="sm">
          <Icon name={icon} size="sm" color={theme.colors.textSecondary} />
          <Typography
            variant="body2"
            weight="medium"
            style={{ color: theme.colors.textPrimary }}
          >
            {label}
          </Typography>
        </Stack>
        <Icon name="ChevronDown" size="sm" color={theme.colors.textSecondary} />
      </Stack>
    </TouchableOpacity>
  );

  const renderModalOption = (
    key: string,
    label: string,
    isSelected: boolean,
    onPress: () => void,
  ) => (
    <TouchableOpacity
      key={key}
      style={[
        styles.optionButton,
        isSelected ? styles.selectedOption : styles.unselectedOption,
      ]}
      onPress={onPress}
    >
      <Typography
        variant="body1"
        weight="medium"
        style={{
          color: isSelected
            ? theme.colors.textInverse
            : theme.colors.textPrimary,
        }}
      >
        {label}
      </Typography>
    </TouchableOpacity>
  );

  const renderModal = (
    visible: boolean,
    onClose: () => void,
    title: string,
    options: Array<{ key: string; label: string }>,
    selectedKey: string,
    onSelect: (key: string) => void,
  ) => (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
    >
      <TouchableOpacity
        style={styles.modalOverlay}
        activeOpacity={1}
        onPress={onClose}
      >
        <Box
          padding="xl"
          borderRadius="lg"
          minWidth={300}
          maxWidth={350}
          backgroundColor={theme.colors.surface}
        >
          <Typography
            variant="h4"
            weight="bold"
            style={{
              textAlign: "center",
              marginBottom: theme.spacing.lg,
              color: theme.colors.textPrimary,
            }}
          >
            {title}
          </Typography>
          {options.map(option =>
            renderModalOption(
              option.key,
              option.label,
              selectedKey === option.key,
              () => onSelect(option.key),
            ),
          )}
        </Box>
      </TouchableOpacity>
    </Modal>
  );

  return (
    <SafeAreaBox edges={["top", "left", "right"]}>
      <Box flex={1}>
        {/* Header Section */}
        <Box paddingHorizontal="sm" paddingVertical="md">
          {/* Search Section */}
          <Input
            placeholder="Search movies..."
            value={searchQuery}
            onChange={setSearchQuery}
            variant="outlined"
            size="auto"
            leftIcon="Search"
            onSubmitEditing={handleSearch}
          />

          {/* Filters Section */}
          <Stack direction="horizontal" spacing="sm">
            {renderDropdownButton("Grid", selectedCategoryLabel, () =>
              setShowCategoryModal(true),
            )}
            {renderDropdownButton("Filter", selectedSortLabel, () =>
              setShowSortModal(true),
            )}
          </Stack>
        </Box>

        {/* Content Section */}
        {activeQuery.isLoading && !activeQuery.data ? (
          // Loading State
          <Box
            flex={1}
            justifyContent="center"
            alignItems="center"
            padding="xl"
          >
            <Stack direction="vertical" spacing="md" align="center">
              <ActivityIndicator size="large" color={theme.colors.primary} />
              <Typography
                variant="body1"
                style={{ color: theme.colors.textSecondary }}
              >
                Loading movies...
              </Typography>
            </Stack>
          </Box>
        ) : (
          // Movie List
          <FlatList
            data={movies}
            renderItem={({ item }) => (
              <MovieCard movie={item} onPress={handleMoviePress} />
            )}
            keyExtractor={item => item.id}
            numColumns={1}
            contentContainerStyle={styles.listContainer}
            onEndReached={handleLoadMore}
            onEndReachedThreshold={1.0}
            onScroll={handleScroll}
            removeClippedSubviews={true}
            showsVerticalScrollIndicator={false}
            maxToRenderPerBatch={10}
            windowSize={10}
            initialNumToRender={10}
            getItemLayout={(data, index) => ({
              length: 200, // 180px height + 20px margins
              offset: 200 * index,
              index,
            })}
            updateCellsBatchingPeriod={50}
            scrollEventThrottle={16}
            refreshControl={
              <RefreshControl
                refreshing={activeQuery.isLoading}
                onRefresh={handleRefresh}
                tintColor={theme.colors.primary}
              />
            }
            ListFooterComponent={
              activeQuery.isFetchingNextPage ? (
                <Box padding="lg" alignItems="center">
                  <ActivityIndicator
                    size="large"
                    color={theme.colors.primary}
                  />
                </Box>
              ) : null
            }
            ListEmptyComponent={
              !activeQuery.isLoading && movies.length === 0 ? (
                <Box
                  flex={1}
                  justifyContent="center"
                  alignItems="center"
                  padding="xl"
                  marginTop="xxl"
                >
                  <Stack direction="vertical" spacing="md" align="center">
                    <Icon
                      name="Search"
                      size="xl"
                      color={theme.colors.textSecondary}
                    />
                    <Typography
                      variant={isCompact ? "h5" : "h4"}
                      weight="medium"
                      style={{
                        color: theme.colors.textSecondary,
                        textAlign: "center",
                      }}
                    >
                      {searchQuery ? "No movies found" : "No movies available"}
                    </Typography>
                    {searchQuery && (
                      <Button
                        title="Clear Search"
                        variant="outline"
                        size="auto"
                        onPress={handleClearSearch}
                      />
                    )}
                  </Stack>
                </Box>
              ) : null
            }
          />
        )}

        {/* Modals */}
        {renderModal(
          showCategoryModal,
          () => setShowCategoryModal(false),
          "Select Category",
          [...CATEGORIES],
          selectedCategory,
          key => handleCategorySelect(key as MovieCategory),
        )}

        {renderModal(
          showSortModal,
          () => setShowSortModal(false),
          "Sort By",
          [...SORT_OPTIONS],
          selectedSortOrder,
          key => handleSortSelect(key as SortOrder),
        )}
      </Box>
    </SafeAreaBox>
  );
};

const styles = StyleSheet.create(theme => ({
  dropdownButton: {
    flex: 1,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.lg,
    borderWidth: 1,
    minHeight: 44,
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
    shadowColor: theme.colors.textPrimary,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  listContainer: {
    flexGrow: 1,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    justifyContent: "center",
    alignItems: "center",
    padding: theme.spacing.lg,
  },
  optionButton: {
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
  },
  selectedOption: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  unselectedOption: {
    backgroundColor: theme.colors.background,
    borderColor: theme.colors.border,
  },
}));
