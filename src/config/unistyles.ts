import { StyleSheet } from "react-native-unistyles";

// Common design tokens
const commonTokens = {
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
    xxxl: 64,
  },
  fontSize: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 20,
    xxl: 24,
    xxxl: 30,
    xxxxl: 36,
  },
  fontWeight: {
    normal: "normal",
    medium: "500",
    semibold: "600",
    bold: "bold",
  },
  iconSize: {
    xs: 12,
    sm: 16,
    md: 20,
    lg: 24,
    xl: 28,
    xxl: 32,
    xxxl: 40,
    xxxxl: 48,
  },
  borderRadius: {
    none: 0,
    sm: 4,
    md: 8,
    lg: 12,
    xl: 16,
    xxl: 24,
    full: 9999,
  },
};

// Simple light theme
const lightTheme = {
  colors: {
    primary: "#007AFF",
    secondary: "#FFD700",
    background: "#F5F5F5",
    surface: "#FFFFFF",
    textPrimary: "#1F2937",
    textSecondary: "#6B7280",
    textTertiary: "#9CA3AF",
    textInverse: "#FFFFFF",
    border: "#E5E7EB",
    shadow: "rgba(0, 0, 0, 0.1)",
    success: "#10B981",
    warning: "#F59E0B",
    error: "#EF4444",
    info: "#3B82F6",
    gray100: "#F3F4F6",
  },
  ...commonTokens,
};

// Simple dark theme
const darkTheme = {
  colors: {
    primary: "#4DA3FF",
    secondary: "#FFE55C",
    background: "#000000",
    surface: "#1F2937",
    textPrimary: "#F9FAFB",
    textSecondary: "#D1D5DB",
    textTertiary: "#9CA3AF",
    textInverse: "#111827",
    border: "#374151",
    shadow: "rgba(0, 0, 0, 0.3)",
    success: "#10B981",
    warning: "#F59E0B",
    error: "#EF4444",
    info: "#3B82F6",
    gray100: "#1F2937",
  },
  ...commonTokens,
};

// App themes
const appThemes = {
  light: lightTheme,
  dark: darkTheme,
};

// Breakpoints
const breakpoints = {
  xs: 0,
  sm: 576,
  md: 768,
  lg: 992,
  xl: 1200,
};

// TypeScript types
type AppThemes = typeof appThemes;
type AppBreakpoints = typeof breakpoints;

declare module "react-native-unistyles" {
  export interface UnistylesThemes extends AppThemes {}
  export interface UnistylesBreakpoints extends AppBreakpoints {}
}

// Configure Unistyles
StyleSheet.configure({
  themes: appThemes,
  breakpoints,
  settings: {
    adaptiveThemes: false,
    initialTheme: "dark",
  },
});
