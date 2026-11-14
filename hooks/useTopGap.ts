import { Platform, StatusBar } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

// Base padding below status bar/notch for all screens
export const BASE_TOP_PADDING = 16;

/**
 * Returns a uniform, fixed top spacing across all screens.
 * Accurately accounts for device status bar height, notches, and dynamic islands.
 */
export function useTopGap(): number {
  const insets = useSafeAreaInsets();

  const statusBarHeight =
    Platform.OS === "android"
      ? Math.max(insets.top, StatusBar.currentHeight || 0)
      : insets.top;

  // Fallback to at least 20px if insets haven't mounted yet
  const safeTop = Math.max(statusBarHeight, 20);

  return safeTop + BASE_TOP_PADDING;
}
