import { Image } from "expo-image";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { colors, fonts } from "@/constants/theme";

type SelectFieldProps = {
  label: string;
  value: string;
  /** Opens the list of options. */
  onPress: () => void;
};

// Looks like <TextField>, but opens a list instead of the keyboard.
// From the Figma "Text Field" component with a chevron as its trailing icon.
export function SelectField({ label, value, onPress }: SelectFieldProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${label}: ${value}`}
        accessibilityHint="Opens a list of options"
        onPress={onPress}
        style={({ pressed }) => [styles.field, pressed && styles.pressed]}
      >
        <Text style={styles.value} numberOfLines={1}>
          {value}
        </Text>
        <Image source={require("@/assets/images/chevron-down.svg")} style={styles.icon} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignSelf: "stretch",
    gap: 8,
  },
  label: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.slate300,
  },
  field: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    height: 54,
    paddingHorizontal: 20,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.slate700,
    backgroundColor: colors.slate800,
  },
  pressed: {
    opacity: 0.7,
  },
  value: {
    flex: 1,
    fontFamily: fonts.regular,
    fontSize: 16,
    color: colors.slate50,
  },
  icon: {
    width: 20,
    height: 20,
  },
});
