import { Pressable, PressableProps, StyleSheet, Text } from "react-native";

import { colors, fonts } from "@/constants/theme";

type ButtonProps = Omit<PressableProps, "children"> & {
  label: string;
  variant?: "primary" | "ghost";
};

// Pill button from the Figma "Button" component.
// Figma also has Secondary and Outline types: add them here when a screen needs them.
export function Button({ label, variant = "primary", style, ...pressableProps }: ButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      style={(state) => [
        styles.container,
        variant === "primary" && styles.primary,
        state.pressed && styles.pressed,
        typeof style === "function" ? style(state) : style,
      ]}
      {...pressableProps}
    >
      <Text style={[styles.label, variant === "ghost" && styles.labelGhost]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 999,
  },
  primary: {
    backgroundColor: colors.rose500,
  },
  pressed: {
    opacity: 0.85,
  },
  label: {
    fontFamily: fonts.semiBold,
    fontSize: 16,
    color: colors.white,
  },
  labelGhost: {
    color: colors.rose500,
  },
});
