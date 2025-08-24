import React from "react";
import { View, ViewProps } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import { Typography } from "./Typography";

interface BadgeProps extends ViewProps {
  variant?: "primary" | "secondary" | "success" | "warning" | "error" | "info";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  dot?: boolean;
}

export const Badge: React.FC<BadgeProps> = ({
  variant = "primary",
  size = "md",
  children,
  dot = false,
  style,
  ...props
}) => {
  styles.useVariants({
    variant,
    size,
    hasDot: dot,
  });

  return (
    <View style={[styles.badge, style]} {...props}>
      {dot && <View style={styles.dot} />}
      <Typography
        variant={size === "lg" ? "body1" : size === "sm" ? "caption" : "body2"}
        weight="medium"
        style={styles.text}
      >
        {children}
      </Typography>
    </View>
  );
};

const styles = StyleSheet.create(theme => ({
  badge: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    variants: {
      variant: {
        primary: {
          backgroundColor: theme.colors.primary,
        },
        secondary: {
          backgroundColor: theme.colors.secondary,
        },
        success: {
          backgroundColor: theme.colors.success,
        },
        warning: {
          backgroundColor: theme.colors.warning,
        },
        error: {
          backgroundColor: theme.colors.error,
        },
        info: {
          backgroundColor: theme.colors.info,
        },
      },
      size: {
        sm: {
          paddingHorizontal: theme.spacing.sm,
          paddingVertical: theme.spacing.xs,
          borderRadius: theme.borderRadius.sm,
        },
        md: {
          paddingHorizontal: theme.spacing.md,
          paddingVertical: theme.spacing.sm,
          borderRadius: theme.borderRadius.md,
        },
        lg: {
          paddingHorizontal: theme.spacing.lg,
          paddingVertical: theme.spacing.md,
          borderRadius: theme.borderRadius.md,
        },
      },
      hasDot: {
        true: {
          paddingLeft: theme.spacing.xs,
        },
        false: {
          paddingLeft: theme.spacing.sm,
        },
      },
    },
    compoundVariants: [
      // Small badges with dots need different padding
      {
        size: "sm",
        hasDot: true,
        styles: {
          paddingLeft: theme.spacing.xs,
          paddingRight: theme.spacing.sm,
        },
      },
      // Large badges with dots need more spacing
      {
        size: "lg",
        hasDot: true,
        styles: {
          paddingLeft: theme.spacing.sm,
          paddingRight: theme.spacing.lg,
        },
      },
      // Error badges with large size need different border radius
      {
        variant: "error",
        size: "lg",
        styles: {
          borderRadius: theme.borderRadius.lg,
        },
      },
      // Success badges with small size need different padding
      {
        variant: "success",
        size: "sm",
        styles: {
          paddingHorizontal: theme.spacing.xs,
          paddingVertical: theme.spacing.xs,
        },
      },
    ],
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
    variants: {
      variant: {
        primary: {
          backgroundColor: theme.colors.textInverse,
        },
        secondary: {
          backgroundColor: theme.colors.textInverse,
        },
        success: {
          backgroundColor: theme.colors.textInverse,
        },
        warning: {
          backgroundColor: theme.colors.textInverse,
        },
        error: {
          backgroundColor: theme.colors.textInverse,
        },
        info: {
          backgroundColor: theme.colors.textInverse,
        },
      },
    },
    compoundVariants: [
      // Large badges need larger dots
      {
        size: "lg",
        styles: {
          width: 8,
          height: 8,
          borderRadius: 4,
          marginRight: 8,
        },
      },
      // Small badges need smaller dots
      {
        size: "sm",
        styles: {
          width: 4,
          height: 4,
          borderRadius: 2,
          marginRight: 4,
        },
      },
    ],
  },
  text: {
    variants: {
      variant: {
        primary: {
          color: theme.colors.textInverse,
        },
        secondary: {
          color: theme.colors.textInverse,
        },
        success: {
          color: theme.colors.textInverse,
        },
        warning: {
          color: theme.colors.textInverse,
        },
        error: {
          color: theme.colors.textInverse,
        },
        info: {
          color: theme.colors.textInverse,
        },
      },
    },
    compoundVariants: [
      // Error badges need bolder text
      {
        variant: "error",
        styles: {
          fontWeight: "600",
        },
      },
      // Warning badges need different text weight
      {
        variant: "warning",
        styles: {
          fontWeight: "500",
        },
      },
    ],
  },
}));
