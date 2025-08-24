import React from "react";
import { View, ViewProps } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import { SpacingToken } from "@/types/theme";

interface StackProps extends ViewProps {
  direction?: "vertical" | "horizontal";
  spacing?: SpacingToken | number;
  align?: "start" | "center" | "end" | "stretch";
  justify?:
    | "start"
    | "center"
    | "end"
    | "space-between"
    | "space-around"
    | "space-evenly";
  wrap?: boolean;
  children: React.ReactNode;
}

export const Stack: React.FC<StackProps> = ({
  direction = "vertical",
  spacing = "md",
  align = "start",
  justify = "start",
  wrap = false,
  style,
  children,
  ...props
}) => {
  const { theme } = useUnistyles();

  const getSpacingValue = (value: SpacingToken | number) => {
    if (typeof value === "string") {
      return theme.spacing[value as SpacingToken];
    }
    return value;
  };

  const getAlignment = (align: string) => {
    switch (align) {
      case "start":
        return direction === "vertical" ? "flex-start" : "flex-start";
      case "center":
        return "center";
      case "end":
        return direction === "vertical" ? "flex-end" : "flex-end";
      case "stretch":
        return direction === "vertical" ? "stretch" : "stretch";
      default:
        return "flex-start";
    }
  };

  const getJustification = (justify: string) => {
    switch (justify) {
      case "start":
        return "flex-start";
      case "center":
        return "center";
      case "end":
        return "flex-end";
      case "space-between":
        return "space-between";
      case "space-around":
        return "space-around";
      case "space-evenly":
        return "space-evenly";
      default:
        return "flex-start";
    }
  };

  const stackStyle = {
    flexDirection: direction === "vertical" ? "column" : "row",
    alignItems: getAlignment(align),
    justifyContent: getJustification(justify),
    flexWrap: wrap ? "wrap" : "nowrap",
  };

  const spacingValue = getSpacingValue(spacing);

  // Apply spacing to children
  const childrenWithSpacing = React.Children.toArray(children).map(
    (child, index) => {
      if (!React.isValidElement(child)) return child;

      const isLast = index === React.Children.count(children) - 1;
      const spacingStyle = isLast
        ? {}
        : {
            [direction === "vertical" ? "marginBottom" : "marginRight"]:
              spacingValue,
          };

      const childElement = child as React.ReactElement<any>;
      return React.cloneElement(childElement, {
        style: [childElement.props.style, spacingStyle],
      });
    },
  );

  return (
    <View style={[styles.base, stackStyle, style]} {...props}>
      {childrenWithSpacing}
    </View>
  );
};

const styles = StyleSheet.create({
  base: {
    // Base stack styles
  },
});
