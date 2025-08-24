import React from "react";
import { View, ViewProps } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import { UnistylesRuntime } from "react-native-unistyles";
import { SpacingToken } from "@/types/theme";

interface GridProps extends ViewProps {
  spacing?: SpacingToken | number;
  columns?: number;
  compactColumns?: number; // For small phones (< 375px)
  standardColumns?: number; // For medium phones (375-414px)
  expandedColumns?: number; // For large phones (>= 414px)
  children: React.ReactNode;
}

export const Grid: React.FC<GridProps> = ({
  spacing = "md",
  columns,
  compactColumns = 1,
  standardColumns = 2,
  expandedColumns = 2,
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

  const screenWidth = UnistylesRuntime.screen.width;

  // Determine columns based on screen size or use fixed columns
  let finalColumns = columns || standardColumns;
  if (!columns) {
    if (screenWidth < 375) {
      finalColumns = compactColumns;
    } else if (screenWidth >= 414) {
      finalColumns = expandedColumns;
    }
  }

  const spacingValue = getSpacingValue(spacing);

  // Apply spacing to children
  const childrenWithSpacing = React.Children.toArray(children).map(
    (child, index) => {
      if (!React.isValidElement(child)) return child;

      const isLastInRow = (index + 1) % finalColumns === 0;
      const isLastRow = index >= React.Children.count(children) - finalColumns;

      const spacingStyle = {
        marginRight: isLastInRow ? 0 : spacingValue,
        marginBottom: isLastRow ? 0 : spacingValue,
      };

      const childElement = child as React.ReactElement<any>;
      return React.cloneElement(childElement, {
        style: [childElement.props.style, spacingStyle],
      });
    },
  );

  const gridStyle = [
    styles.base,
    {
      flexDirection: "row",
      flexWrap: "wrap",
    },
    style,
  ];

  return (
    <View style={gridStyle} {...props}>
      {childrenWithSpacing}
    </View>
  );
};

const styles = StyleSheet.create({
  base: {
    // Base grid styles
  },
});
