import { Pressable, PressableProps, StyleSheet, Text } from "react-native";

import { colors, fonts } from "@/constants/theme";

type FilterTagProps = Omit<PressableProps, "children"> & {
  label: string;
  selected?: boolean;
};

// Pill tag from the Figma "Filter Tag" component, used to filter albums by genre.
export function FilterTag({ label, selected = false, style, ...pressableProps }: FilterTagProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      style={(state) => [
        styles.container,
        selected ? styles.selected : styles.unselected,
        state.pressed && styles.pressed,
        typeof style === "function" ? style(state) : style,
      ]}
      {...pressableProps}
    >
      <Text style={[styles.label, selected && styles.labelSelected]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 999,
    // Both variants keep a 1px border so the pill doesn't change size when selected.
    borderWidth: 1,
  },
  selected: {
    backgroundColor: colors.rose500,
    borderColor: colors.rose500,
  },
  unselected: {
    borderColor: colors.slate50,
  },
  pressed: {
    opacity: 0.7,
  },
  label: {
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 20,
    color: colors.slate50,
  },
  labelSelected: {
    fontFamily: fonts.semiBold,
  },
});
