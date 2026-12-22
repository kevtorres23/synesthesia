import { Pressable, PressableProps, StyleSheet, Text } from "react-native";

import { colors, fonts } from "@/constants/theme";

type ButtonProps = Omit<PressableProps, "children"> & {
  label: string;
  variant?: "primary" | "secondary" | "ghost";
};

// Pill button from the Figma "Button" component.
// Figma also has an Outline type: add it here when a screen needs it.
export function Button({ label, variant = "primary", style, ...pressableProps }: ButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      style={(state) => [
        styles.container,
        variant === "primary" && styles.primary,
        variant === "secondary" && styles.secondary,
        state.pressed && styles.pressed,
        typeof style === "function" ? style(state) : style,
      ]}
      {...pressableProps}
    >
      <Text
        style={[
          styles.label,
          variant === "secondary" && styles.labelSecondary,
          variant === "ghost" && styles.labelGhost,
        ]}
      >
        {label}
      </Text>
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
  secondary: {
    backgroundColor: colors.rose50,
  },
  pressed: {
    opacity: 0.85,
  },
  label: {
    fontFamily: fonts.semiBold,
    fontSize: 16,
    color: colors.white,
  },
  labelSecondary: {
    color: colors.rose600,
  },
  labelGhost: {
    color: colors.rose500,
  },
});
