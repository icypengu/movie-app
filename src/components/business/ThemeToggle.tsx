import React from "react";
import { TouchableOpacity } from "react-native";
import {
  StyleSheet,
  useUnistyles,
  UnistylesRuntime,
} from "react-native-unistyles";
import { Typography } from "@/components/ui";

interface ThemeToggleProps {
  style?: any;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ style }) => {
  const { theme } = useUnistyles();

  const toggleTheme = () => {
    const currentTheme = UnistylesRuntime.themeName;
    const newTheme = currentTheme === "light" ? "dark" : "light";

    // Set theme directly - this will override adaptive theme behavior
    UnistylesRuntime.setTheme(newTheme);
  };

  const isDark = UnistylesRuntime.themeName === "dark";

  return (
    <TouchableOpacity
      style={[
        styles.button,
        {
          backgroundColor: theme.colors.primary,
          borderColor: theme.colors.border,
        },
        style,
      ]}
      onPress={toggleTheme}
    >
      <Typography variant="body2" weight="medium" color="inverse">
        {isDark ? "☀️ Light" : "🌙 Dark"}
      </Typography>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create(theme => ({
  button: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.md,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
}));
