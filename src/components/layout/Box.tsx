import React from "react";
import { View, ViewProps } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import { SpacingToken, BorderRadiusToken } from "@/types/theme";

interface BoxProps extends ViewProps {
  padding?: SpacingToken | number;
  paddingHorizontal?: SpacingToken | number;
  paddingVertical?: SpacingToken | number;
  paddingTop?: SpacingToken | number;
  paddingBottom?: SpacingToken | number;
  paddingLeft?: SpacingToken | number;
  paddingRight?: SpacingToken | number;

  margin?: SpacingToken | number;
  marginHorizontal?: SpacingToken | number;
  marginVertical?: SpacingToken | number;
  marginTop?: SpacingToken | number;
  marginBottom?: SpacingToken | number;
  marginLeft?: SpacingToken | number;
  marginRight?: SpacingToken | number;

  backgroundColor?: string;
  borderRadius?: BorderRadiusToken | number;
  borderWidth?: number;
  borderColor?: string;

  flex?: number;
  flexDirection?: "row" | "column" | "row-reverse" | "column-reverse";
  alignItems?: "flex-start" | "flex-end" | "center" | "stretch" | "baseline";
  justifyContent?:
    | "flex-start"
    | "flex-end"
    | "center"
    | "space-between"
    | "space-around"
    | "space-evenly";

  width?: number | string;
  height?: number | string;
  minWidth?: number | string;
  minHeight?: number | string;
  maxWidth?: number | string;
  maxHeight?: number | string;
}

export const Box: React.FC<BoxProps> = ({
  padding,
  paddingHorizontal,
  paddingVertical,
  paddingTop,
  paddingBottom,
  paddingLeft,
  paddingRight,

  margin,
  marginHorizontal,
  marginVertical,
  marginTop,
  marginBottom,
  marginLeft,
  marginRight,

  backgroundColor,
  borderRadius,
  borderWidth,
  borderColor,

  flex,
  flexDirection,
  alignItems,
  justifyContent,

  width,
  height,
  minWidth,
  minHeight,
  maxWidth,
  maxHeight,

  style,
  children,
  ...props
}) => {
  const { theme } = useUnistyles();

  const getSpacingValue = (
    value: keyof typeof theme.spacing | number | undefined,
  ) => {
    if (typeof value === "string") {
      return theme.spacing[value as keyof typeof theme.spacing];
    }
    return value;
  };

  const getBorderRadiusValue = (
    value: keyof typeof theme.borderRadius | number | undefined,
  ) => {
    if (typeof value === "string") {
      return theme.borderRadius[value as keyof typeof theme.borderRadius];
    }
    return value;
  };

  const boxStyle = {
    // Spacing
    padding: getSpacingValue(padding),
    paddingHorizontal: getSpacingValue(paddingHorizontal),
    paddingVertical: getSpacingValue(paddingVertical),
    paddingTop: getSpacingValue(paddingTop),
    paddingBottom: getSpacingValue(paddingBottom),
    paddingLeft: getSpacingValue(paddingLeft),
    paddingRight: getSpacingValue(paddingRight),

    margin: getSpacingValue(margin),
    marginHorizontal: getSpacingValue(marginHorizontal),
    marginVertical: getSpacingValue(marginVertical),
    marginTop: getSpacingValue(marginTop),
    marginBottom: getSpacingValue(marginBottom),
    marginLeft: getSpacingValue(marginLeft),
    marginRight: getSpacingValue(marginRight),

    // Background and borders
    backgroundColor: backgroundColor,
    borderRadius: getBorderRadiusValue(borderRadius),
    borderWidth,
    borderColor: borderColor || theme.colors.border,

    // Flexbox
    flex,
    flexDirection,
    alignItems,
    justifyContent,

    // Dimensions
    width,
    height,
    minWidth,
    minHeight,
    maxWidth,
    maxHeight,
  };

  return (
    <View style={[styles.base, boxStyle, style]} {...props}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  base: {
    // Base box styles
  },
});
