// Design tokens, mirrored from the Figma file's color styles and typography.
// Reuse these instead of hardcoding hex values or font names in screens.

export const colors = {
  slate200: "#E2E8F0",
  slate900: "#0F172A",
  rose500: "#F43F5E",
  white: "#FFFFFF",
} as const;

// Font family names as registered by `useFonts` in src/app/_layout.tsx.
export const fonts = {
  regular: "Geologica_400Regular",
  semiBold: "Geologica_600SemiBold",
} as const;
