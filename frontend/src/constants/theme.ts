// Design tokens, mirrored from the Figma file's color styles and typography.
// Reuse these instead of hardcoding hex values or font names in screens.

export const colors = {
  slate50: "#F8FAFC",
  slate200: "#E2E8F0",
  slate300: "#CBD5E1",
  slate400: "#94A3B8",
  slate700: "#334155",
  slate800: "#1E293B",
  slate900: "#0F172A",
  rose500: "#F43F5E",
  white: "#FFFFFF",
} as const;

// Font family names as registered by `useFonts` in src/app/_layout.tsx.
export const fonts = {
  light: "Geologica_300Light",
  regular: "Geologica_400Regular",
  medium: "Geologica_500Medium",
  semiBold: "Geologica_600SemiBold",
} as const;
