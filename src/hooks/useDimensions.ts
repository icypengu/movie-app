import { UnistylesRuntime } from "react-native-unistyles";

export const useDimensions = () => {
  const screenWidth = UnistylesRuntime.screen.width;
  const screenHeight = UnistylesRuntime.screen.height;

  return {
    // Screen dimensions
    screen: {
      width: screenWidth,
      height: screenHeight,
    },

    // Status bar dimensions
    statusBar: {
      width: UnistylesRuntime.statusBar.width,
      height: UnistylesRuntime.statusBar.height,
    },

    // Navigation bar dimensions
    navigationBar: {
      width: UnistylesRuntime.navigationBar.width,
      height: UnistylesRuntime.navigationBar.height,
    },

    // Safe area insets
    insets: {
      top: UnistylesRuntime.insets.top,
      bottom: UnistylesRuntime.insets.bottom,
      left: UnistylesRuntime.insets.left,
      right: UnistylesRuntime.insets.right,
      ime: UnistylesRuntime.insets.ime,
    },

    // Device properties
    pixelRatio: UnistylesRuntime.pixelRatio,
    fontScale: UnistylesRuntime.fontScale,

    // Phone-specific responsive utilities
    isSmallPhone: screenWidth < 375, // iPhone SE, small Android phones
    isMediumPhone: screenWidth >= 375 && screenWidth < 414, // iPhone 12/13/14, most Android phones
    isLargePhone: screenWidth >= 414, // iPhone 12/13/14 Pro Max, large Android phones

    // Responsive breakpoints for phones
    isCompact: screenWidth < 375,
    isStandard: screenWidth >= 375 && screenWidth < 414,
    isExpanded: screenWidth >= 414,

    // Aspect ratio helpers
    isTall: screenHeight / screenWidth > 2, // Very tall screens
    isWide: screenWidth / screenHeight > 0.5, // Wide screens (landscape)
  };
};
