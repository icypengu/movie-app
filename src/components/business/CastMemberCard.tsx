import React from "react";
import { View, Text } from "react-native";
import { Image } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import { CastMember } from "@/types/Movie";
import { API_CONFIG } from "@/config/api";
import { Box } from "@/components/layout";
import { Typography } from "@/components/ui";

interface CastMemberCardProps {
  castMember: CastMember;
}

export const CastMemberCard: React.FC<CastMemberCardProps> = ({
  castMember,
}) => {
  const { theme } = useUnistyles();

  const imageUrl = castMember.profilePath
    ? `${API_CONFIG.TMDB.IMAGE_BASE_URL}/w185${castMember.profilePath}`
    : API_CONFIG.TMDB.PLACEHOLDER_IMAGE;

  return (
    <Box style={styles.container}>
      <Image source={{ uri: imageUrl }} style={styles.profileImage} />
      <Box style={styles.info}>
        <Typography
          variant="caption"
          weight="semibold"
          color="primary"
          numberOfLines={2}
          style={{ marginBottom: theme.spacing.xs }}
        >
          {castMember.name}
        </Typography>
        <Typography
          variant="caption"
          color="secondary"
          numberOfLines={2}
          style={{ fontSize: theme.fontSize.xs }}
        >
          {castMember.character}
        </Typography>
      </Box>
    </Box>
  );
};

const styles = StyleSheet.create(theme => ({
  container: {
    width: 120,
    marginRight: theme.spacing.md,
    alignItems: "center",
  },
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: theme.spacing.sm,
  },
  info: {
    alignItems: "center",
    width: "100%",
  },
}));
