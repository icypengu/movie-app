import React from "react";
import { View, ViewProps } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import { SpacingToken } from "@/types/theme";

interface DividerProps extends ViewProps {
  orientation?: "horizontal" | "vertical";
  spacing?: SpacingToken | number;
  color?: string;
  thickness?: number;
}

export const Divider: React.FC<DividerProps> = ({
  orientation = "horizontal",
  spacing = "md",
  color,
  thickness = 1,
  style,
  ...props
}) => {
  const { theme } = useUnistyles();

  const getSpacingValue = (value: SpacingToken | number) => {
    if (typeof value === "string") {
      return theme.spacing[value as SpacingToken];
    }
    return value;
  };

  const dividerStyle = [
    styles.base,
    {
      backgroundColor: color || theme.colors.border,
      [orientation === "horizontal" ? "height" : "width"]: thickness,
      [orientation === "horizontal" ? "marginVertical" : "marginHorizontal"]:
        getSpacingValue(spacing),
    },
    style,
  ];

  return <View style={dividerStyle} {...props} />;
};

const styles = StyleSheet.create({
  base: {
    // Base divider styles
  },
});
