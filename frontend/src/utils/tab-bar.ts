import { useFocusEffect } from "expo-router";
import { createContext, use, useCallback } from "react";

// Lets a screen hide the native tab bar while it's focused (the documented
// Expo Router pattern: https://docs.expo.dev/router/advanced/native-tabs/).
// The provider lives in src/app/(tabs)/_layout.tsx.
export const TabBarContext = createContext({
  setIsTabBarHidden: (_hidden: boolean) => {},
});

/** Hides the tab bar while the calling screen is focused. */
export function useHideTabBar() {
  const { setIsTabBarHidden } = use(TabBarContext);
  // useCallback so the effect runs on focus/blur, not on every render.
  useFocusEffect(
    useCallback(() => {
      setIsTabBarHidden(true);
      return () => setIsTabBarHidden(false);
    }, [setIsTabBarHidden]),
  );
}
