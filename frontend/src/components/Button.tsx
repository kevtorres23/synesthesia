import { Pressable, PressableProps, StyleSheet, Text } from "react-native";

import { colors, fonts } from "@/constants/theme";

type ButtonProps = Omit<PressableProps, "children"> & {
  label: string;
};

// Pill button from the Figma "Button" component (Primary type).
// Other types (Secondary, Outline, Ghost) can be added here when a screen needs them.
export function Button({ label, style, ...pressableProps }: ButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      style={(state) => [
        styles.container,
        state.pressed && styles.pressed,
        typeof style === "function" ? style(state) : style,
      ]}
      {...pressableProps}
    >
      <Text style={styles.label}>{label}</Text>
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
});
