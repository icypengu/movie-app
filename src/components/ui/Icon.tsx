import React from "react";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import * as LucideIcons from "lucide-react-native";

// Create a comprehensive type for all valid icon names
type ValidIconNames = {
  [K in keyof typeof LucideIcons]: (typeof LucideIcons)[K] extends React.ComponentType<any>
    ? K
    : never;
}[keyof typeof LucideIcons];

export type IconName = ValidIconNames;

export type IconSize =
  | "xs"
  | "sm"
  | "md"
  | "lg"
  | "xl"
  | "xxl"
  | "xxxl"
  | "xxxxl";

interface IconProps {
  name: IconName;
  size?: IconSize | number;
  color?: string;
  style?: any;
  onPress?: () => void;
}

export const Icon: React.FC<IconProps> = ({
  name,
  size = "md",
  color,
  style,
  onPress,
}) => {
  const { theme } = useUnistyles();

  // Get the icon component from Lucide
  const IconComponent = LucideIcons[name] as React.ComponentType<any>;

  if (!IconComponent) {
    console.warn(`Icon "${name}" not found in Lucide React Native`);
    return null;
  }

  // Use theme color if no color is provided
  const iconColor = color || theme.colors.textPrimary;

  // Handle size prop - can be a token name or direct number
  const iconSize =
    typeof size === "string" ? theme.iconSize[size as IconSize] : size;

  return (
    <IconComponent
      size={iconSize}
      color={iconColor}
      style={[styles.icon, style]}
      onPress={onPress}
    />
  );
};

const styles = StyleSheet.create({
  icon: {
    // Default icon styles
  },
});
