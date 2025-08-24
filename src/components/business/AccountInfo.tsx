import React from "react";
import { View, TouchableOpacity, Image } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";

import { Box, Stack } from "@/components/layout";
import { Typography, Button } from "@/components/ui";
import { Icon } from "@/components/ui/Icon";
import { useAccountDetails } from "@/hooks/useMovies";
import { buildImageUrl } from "@/config/ky";

export const AccountInfo: React.FC = () => {
  const { theme } = useUnistyles();
  const { data: account, isLoading, error, refetch } = useAccountDetails();

  if (isLoading) {
    return (
      <Box padding="lg" alignItems="center">
        <Typography variant="body1" color="secondary">
          Loading account details...
        </Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Box padding="lg" alignItems="center">
        <Stack direction="vertical" spacing="md" align="center">
          <Icon name="AlertCircle" size="lg" color={theme.colors.error} />
          <Typography variant="body1" color="error">
            Failed to load account details
          </Typography>
          <Button
            title="Retry"
            variant="outline"
            size="sm"
            onPress={() => refetch()}
          />
        </Stack>
      </Box>
    );
  }

  if (!account) {
    return (
      <Box padding="lg" alignItems="center">
        <Typography variant="body1" color="secondary">
          No account information available
        </Typography>
      </Box>
    );
  }

  return (
    <Box padding="lg">
      <Stack direction="vertical" spacing="md">
        <Typography variant="h5" weight="bold">
          Account Information
        </Typography>

        <Stack direction="horizontal" spacing="md" align="center">
          {/* Avatar */}
          {account.avatar.tmdbPath ? (
            <Image
              source={{ uri: buildImageUrl(account.avatar.tmdbPath, "w92") }}
              style={styles.avatar}
              resizeMode="cover"
            />
          ) : (
            <Box
              style={[styles.avatar, { backgroundColor: theme.colors.surface }]}
            >
              <Icon name="User" size="lg" color={theme.colors.textSecondary} />
            </Box>
          )}

          {/* Account Details */}
          <Box flex={1}>
            <Stack direction="vertical" spacing="xs">
              <Typography variant="h6" weight="semibold">
                {account.name}
              </Typography>
              <Typography variant="body2" color="secondary">
                @{account.username}
              </Typography>
              <Typography variant="caption" color="secondary">
                ID: {account.id}
              </Typography>
            </Stack>
          </Box>
        </Stack>

        {/* Additional Info */}
        <Stack direction="vertical" spacing="sm">
          <Box flexDirection="row" justifyContent="space-between">
            <Typography variant="body2" color="secondary">
              Country
            </Typography>
            <Typography variant="body2" weight="medium">
              {account.country}
            </Typography>
          </Box>

          <Box flexDirection="row" justifyContent="space-between">
            <Typography variant="body2" color="secondary">
              Language
            </Typography>
            <Typography variant="body2" weight="medium">
              {account.language}
            </Typography>
          </Box>

          <Box flexDirection="row" justifyContent="space-between">
            <Typography variant="body2" color="secondary">
              Include Adult Content
            </Typography>
            <Typography variant="body2" weight="medium">
              {account.includeAdult ? "Yes" : "No"}
            </Typography>
          </Box>
        </Stack>
      </Stack>
    </Box>
  );
};

const styles = StyleSheet.create(theme => ({
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
}));
