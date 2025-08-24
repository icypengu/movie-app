import React from "react";
import { View, ViewProps } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import { UnistylesRuntime } from "react-native-unistyles";

interface SafeAreaBoxProps extends ViewProps {
  edges?: ("top" | "bottom" | "left" | "right")[];
  backgroundColor?: string;
  children: React.ReactNode;
}

export const SafeAreaBox: React.FC<SafeAreaBoxProps> = ({
  edges = ["top", "bottom", "left", "right"],
  backgroundColor,
  style,
  children,
  ...props
}) => {
  const { theme } = useUnistyles();

  const safeAreaStyle = {
    paddingTop: edges.includes("top") ? UnistylesRuntime.insets.top : 0,
    paddingBottom: edges.includes("bottom")
      ? UnistylesRuntime.insets.bottom
      : 0,
    paddingLeft: edges.includes("left") ? UnistylesRuntime.insets.left : 0,
    paddingRight: edges.includes("right") ? UnistylesRuntime.insets.right : 0,
    backgroundColor: backgroundColor || theme.colors.background,
  };

  return (
    <View style={[styles.base, safeAreaStyle, style]} {...props}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  base: {
    flex: 1,
  },
});
