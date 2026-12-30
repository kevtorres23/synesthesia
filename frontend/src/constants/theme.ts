// Design tokens, mirrored from the Figma file's color styles and typography.
// Reuse these instead of hardcoding hex values or font names in screens.

export const colors = {
  slate50: "#F8FAFC",
  slate100: "#F1F5F9",
  slate200: "#E2E8F0",
  slate300: "#CBD5E1",
  slate400: "#94A3B8",
  slate500: "#64748B",
  slate600: "#475569",
  slate700: "#334155",
  slate800: "#1E293B",
  slate900: "#0F172A",
  slate950: "#020617",
  rose50: "#FFF1F2",
  rose200: "#FECDD3",
  rose500: "#F43F5E",
  rose600: "#E11D48",
  white: "#FFFFFF",
} as const;

// Font family names as registered by `useFonts` in src/app/_layout.tsx.
export const fonts = {
  light: "Geologica_300Light",
  regular: "Geologica_400Regular",
  medium: "Geologica_500Medium",
  semiBold: "Geologica_600SemiBold",
} as const;
