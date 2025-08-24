import { useUnistyles, UnistylesRuntime } from "react-native-unistyles";

export function useTheme() {
  const { theme } = useUnistyles();

  const toggleTheme = () => {
    const currentTheme = UnistylesRuntime.themeName;
    const newTheme = currentTheme === "light" ? "dark" : "light";
    UnistylesRuntime.setTheme(newTheme);
  };

  const setTheme = (themeName: "light" | "dark") => {
    UnistylesRuntime.setTheme(themeName);
  };

  const isDark = UnistylesRuntime.themeName === "dark";
  const isLight = UnistylesRuntime.themeName === "light";

  return {
    theme,
    themeName: UnistylesRuntime.themeName,
    isDark,
    isLight,
    toggleTheme,
    setTheme,
  };
}
