import React from "react";
import { Text, TextProps } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import { UnistylesRuntime } from "react-native-unistyles";

export type TypographyVariant =
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "h5"
  | "h6"
  | "body1"
  | "body2"
  | "caption"
  | "overline";

export type TypographyWeight = "normal" | "medium" | "semibold" | "bold";

export type TypographyColor =
  | "primary"
  | "secondary"
  | "tertiary"
  | "inverse"
  | "success"
  | "warning"
  | "error"
  | "info";

interface TypographyProps extends TextProps {
  variant?: TypographyVariant;
  weight?: TypographyWeight;
  color?: TypographyColor;
  children: React.ReactNode;
}

export const Typography: React.FC<TypographyProps> = ({
  variant = "body1",
  weight = "normal",
  color = "primary",
  style,
  children,
  ...props
}) => {
  const screenWidth = UnistylesRuntime.screen.width;
  const isSmallPhone = screenWidth < 375;
  const isLargePhone = screenWidth >= 414;

  styles.useVariants({
    variant,
    weight,
    color,
    screenSize: isSmallPhone
      ? "compact"
      : isLargePhone
      ? "expanded"
      : "standard",
  });

  return (
    <Text style={[styles.text, style]} {...props}>
      {children}
    </Text>
  );
};

const styles = StyleSheet.create(theme => ({
  text: {
    color: theme.colors.textPrimary,
    variants: {
      variant: {
        h1: {
          fontSize: theme.fontSize.xxxxl,
          lineHeight: theme.fontSize.xxxxl * 1.2,
        },
        h2: {
          fontSize: theme.fontSize.xxxl,
          lineHeight: theme.fontSize.xxxl * 1.2,
        },
        h3: {
          fontSize: theme.fontSize.xxl,
          lineHeight: theme.fontSize.xxl * 1.3,
        },
        h4: {
          fontSize: theme.fontSize.xl,
          lineHeight: theme.fontSize.xl * 1.3,
        },
        h5: {
          fontSize: theme.fontSize.lg,
          lineHeight: theme.fontSize.lg * 1.4,
        },
        h6: {
          fontSize: theme.fontSize.md,
          lineHeight: theme.fontSize.md * 1.4,
        },
        body1: {
          fontSize: theme.fontSize.md,
          lineHeight: theme.fontSize.md * 1.5,
        },
        body2: {
          fontSize: theme.fontSize.sm,
          lineHeight: theme.fontSize.sm * 1.5,
        },
        caption: {
          fontSize: theme.fontSize.xs,
          lineHeight: theme.fontSize.xs * 1.4,
        },
        overline: {
          fontSize: theme.fontSize.xs,
          lineHeight: theme.fontSize.xs * 1.2,
          textTransform: "uppercase",
          letterSpacing: 1,
        },
      },
      weight: {
        normal: {
          fontWeight: "normal",
        },
        medium: {
          fontWeight: "500",
        },
        semibold: {
          fontWeight: "600",
        },
        bold: {
          fontWeight: "bold",
        },
      },
      color: {
        primary: {
          color: theme.colors.textPrimary,
        },
        secondary: {
          color: theme.colors.textSecondary,
        },
        tertiary: {
          color: theme.colors.textTertiary,
        },
        inverse: {
          color: theme.colors.textInverse,
        },
        success: {
          color: theme.colors.success,
        },
        warning: {
          color: theme.colors.warning,
        },
        error: {
          color: theme.colors.error,
        },
        info: {
          color: theme.colors.info,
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
      // Headings with bold weight need different line height
      {
        variant: "h1",
        weight: "bold",
        styles: {
          lineHeight: theme.fontSize.xxxxl * 1.1,
        },
      },
      {
        variant: "h2",
        weight: "bold",
        styles: {
          lineHeight: theme.fontSize.xxxl * 1.1,
        },
      },
      {
        variant: "h3",
        weight: "bold",
        styles: {
          lineHeight: theme.fontSize.xxl * 1.2,
        },
      },
      // Body text with medium weight needs different line height
      {
        variant: "body1",
        weight: "medium",
        styles: {
          lineHeight: theme.fontSize.md * 1.4,
        },
      },
      {
        variant: "body2",
        weight: "medium",
        styles: {
          lineHeight: theme.fontSize.sm * 1.4,
        },
      },
      // Caption with semibold weight needs different styling
      {
        variant: "caption",
        weight: "semibold",
        styles: {
          lineHeight: theme.fontSize.xs * 1.3,
          letterSpacing: 0.5,
        },
      },
      // Overline with bold weight needs different letter spacing
      {
        variant: "overline",
        weight: "bold",
        styles: {
          letterSpacing: 1.5,
        },
      },
      // Compact phones need smaller font sizes
      {
        screenSize: "compact",
        styles: {
          fontSize: theme.fontSize.sm,
        },
      },
      // Expanded phones need larger font sizes
      {
        screenSize: "expanded",
        styles: {
          fontSize: theme.fontSize.lg,
        },
      },
      // Compact phones with headings need adjusted sizes
      {
        variant: "h1",
        screenSize: "compact",
        styles: {
          fontSize: theme.fontSize.xxxl,
          lineHeight: theme.fontSize.xxxl * 1.2,
        },
      },
      {
        variant: "h2",
        screenSize: "compact",
        styles: {
          fontSize: theme.fontSize.xxl,
          lineHeight: theme.fontSize.xxl * 1.2,
        },
      },
      // Expanded phones with headings need larger sizes
      {
        variant: "h1",
        screenSize: "expanded",
        styles: {
          fontSize: theme.fontSize.xxxxl,
          lineHeight: theme.fontSize.xxxxl * 1.2,
        },
      },
      {
        variant: "h2",
        screenSize: "expanded",
        styles: {
          fontSize: theme.fontSize.xxxxl,
          lineHeight: theme.fontSize.xxxxl * 1.2,
        },
      },
    ],
  },
}));
