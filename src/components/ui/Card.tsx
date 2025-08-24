import React from "react";
import { View, ViewProps } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import { SpacingToken } from "@/types/theme";

interface CardProps extends ViewProps {
  padding?: SpacingToken | number;
  elevation?: number;
  shadowColor?: string;
  variant?: "default" | "elevated" | "outlined";
  children: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({
  padding = "md",
  elevation = 2,
  shadowColor,
  variant = "default",
  style,
  children,
  ...props
}) => {
  const { theme } = useUnistyles();

  const getPaddingValue = (value: SpacingToken | number) => {
    if (typeof value === "string") {
      return theme.spacing[value as SpacingToken];
    }
    return value;
  };

  styles.useVariants({
    variant: variant === "default" ? undefined : variant,
    elevation: elevation > 0 ? "high" : "low",
  });

  const cardStyle = {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    padding: getPaddingValue(padding),
    shadowColor: shadowColor || theme.colors.shadow,
    shadowOffset: { width: 0, height: elevation },
    shadowOpacity: 0.1,
    shadowRadius: elevation * 2,
    elevation,
  };

  return (
    <View style={[styles.base, cardStyle, style]} {...props}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create(theme => ({
  base: {
    // Base card styles
  },
  card: {
    variants: {
      variant: {
        default: {
          backgroundColor: theme.colors.surface,
          borderWidth: 0,
        },
        elevated: {
          backgroundColor: theme.colors.surface,
          borderWidth: 0,
        },
        outlined: {
          backgroundColor: theme.colors.surface,
          borderWidth: 1,
          borderColor: theme.colors.border,
        },
      },
      elevation: {
        low: {
          shadowOpacity: 0.05,
          shadowRadius: 2,
          elevation: 1,
        },
        high: {
          shadowOpacity: 0.15,
          shadowRadius: 8,
          elevation: 4,
        },
      },
    },
    compoundVariants: [
      // Outlined cards with high elevation need different styling
      {
        variant: "outlined",
        elevation: "high",
        styles: {
          borderWidth: 0,
          shadowOpacity: 0.2,
        },
      },
      // Elevated cards with low elevation need subtle shadows
      {
        variant: "elevated",
        elevation: "low",
        styles: {
          shadowOpacity: 0.08,
          shadowRadius: 4,
        },
      },
      // Default cards with high elevation need more prominent shadows
      {
        variant: "default",
        elevation: "high",
        styles: {
          shadowOpacity: 0.25,
          shadowRadius: 12,
        },
      },
    ],
  },
}));
