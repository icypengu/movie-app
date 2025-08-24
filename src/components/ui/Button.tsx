import React from "react";
import { TouchableOpacity, TouchableOpacityProps } from "react-native";
import {
  StyleSheet,
  useUnistyles,
  UnistylesVariants,
} from "react-native-unistyles";
import { UnistylesRuntime } from "react-native-unistyles";
import { Typography } from "./Typography";
import { Stack } from "../layout/Stack";

type ButtonProps = TouchableOpacityProps & {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg" | "auto";
  title: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
  loading?: boolean;
};

export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  size = "auto",
  title,
  leftIcon,
  rightIcon,
  fullWidth = false,
  loading = false,
  disabled,
  style,
  ...props
}) => {
  const screenWidth = UnistylesRuntime.screen.width;
  const isSmallPhone = screenWidth < 375;
  const isLargePhone = screenWidth >= 414;

  // Auto-size logic based on phone screen size
  const autoSize =
    size === "auto" ? (isSmallPhone ? "sm" : isLargePhone ? "lg" : "md") : size;

  styles.useVariants({
    variant,
    size: autoSize,
    screenSize: isSmallPhone
      ? "compact"
      : isLargePhone
      ? "expanded"
      : "standard",
  });

  return (
    <TouchableOpacity
      style={[styles.button, { width: fullWidth ? "100%" : undefined }, style]}
      disabled={disabled || loading}
      {...props}
    >
      <Stack
        direction="horizontal"
        spacing="sm"
        align="center"
        justify="center"
      >
        {leftIcon && leftIcon}
        <Typography
          variant={
            autoSize === "lg" ? "h6" : autoSize === "sm" ? "body2" : "body1"
          }
          weight="medium"
          style={styles.buttonText}
        >
          {loading ? "Loading..." : title}
        </Typography>
        {rightIcon && rightIcon}
      </Stack>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create(theme => ({
  button: {
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    variants: {
      variant: {
        primary: {
          backgroundColor: theme.colors.primary,
          borderColor: theme.colors.primary,
        },
        secondary: {
          backgroundColor: theme.colors.secondary,
          borderColor: theme.colors.secondary,
        },
        outline: {
          backgroundColor: "transparent",
          borderColor: theme.colors.primary,
          borderWidth: 1,
        },
        ghost: {
          backgroundColor: "transparent",
          borderColor: "transparent",
        },
      },
      size: {
        sm: {
          paddingHorizontal: theme.spacing.md,
          paddingVertical: theme.spacing.sm,
          borderRadius: theme.borderRadius.md,
        },
        md: {
          paddingHorizontal: theme.spacing.lg,
          paddingVertical: theme.spacing.md,
          borderRadius: theme.borderRadius.md,
        },
        lg: {
          paddingHorizontal: theme.spacing.xl,
          paddingVertical: theme.spacing.lg,
          borderRadius: theme.borderRadius.lg,
        },
      },
      screenSize: {
        compact: {
          // Compact phone styles
        },
        standard: {
          // Standard phone styles
        },
        expanded: {
          // Expanded phone styles
        },
      },
    },
    compoundVariants: [
      // Small outline buttons need smaller border radius
      {
        variant: "outline",
        size: "sm",
        styles: {
          borderRadius: theme.borderRadius.sm,
        },
      },
      // Large ghost buttons need more padding
      {
        variant: "ghost",
        size: "lg",
        styles: {
          paddingHorizontal: theme.spacing.xxl,
          paddingVertical: theme.spacing.xl,
        },
      },
      // Secondary buttons with large size need different border radius
      {
        variant: "secondary",
        size: "lg",
        styles: {
          borderRadius: theme.borderRadius.xl,
        },
      },
      // Compact phones with small buttons need tighter spacing
      {
        screenSize: "compact",
        size: "sm",
        styles: {
          paddingHorizontal: theme.spacing.sm,
          paddingVertical: theme.spacing.xs,
        },
      },
      // Expanded phones with large buttons need more padding
      {
        screenSize: "expanded",
        size: "lg",
        styles: {
          paddingHorizontal: theme.spacing.xxl,
          paddingVertical: theme.spacing.xl,
        },
      },
      // Outline buttons on expanded phones need different border radius
      {
        variant: "outline",
        screenSize: "expanded",
        styles: {
          borderRadius: theme.borderRadius.xl,
        },
      },
      // Ghost buttons on compact phones need different padding
      {
        variant: "ghost",
        screenSize: "compact",
        styles: {
          paddingHorizontal: theme.spacing.sm,
          paddingVertical: theme.spacing.xs,
        },
      },
    ],
  },
  buttonText: {
    variants: {
      variant: {
        primary: {
          color: theme.colors.textInverse,
        },
        secondary: {
          color: theme.colors.textInverse,
        },
        outline: {
          color: theme.colors.primary,
        },
        ghost: {
          color: theme.colors.primary,
        },
      },
    },
    compoundVariants: [
      // Ghost buttons with large size need different text color
      {
        variant: "ghost",
        styles: {
          fontWeight: "500",
        },
      },
      // Outline buttons with secondary color when in dark theme
      {
        variant: "outline",
        styles: {
          textDecorationLine: "none",
        },
      },
      // Expanded phones need different font weight
      {
        screenSize: "expanded",
        styles: {
          fontWeight: "500",
        },
      },
      // Compact phones need smaller text
      {
        screenSize: "compact",
        styles: {
          fontSize: theme.fontSize.sm,
        },
      },
    ],
  },
}));
