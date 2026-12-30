import { Image, type ImageProps } from "expo-image";
import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { colors, fonts } from "@/constants/theme";

type ScreenTopBarProps = {
  title: string;
  /** Optional round button on the right, e.g. to sort a list. */
  action?: {
    icon: ImageProps["source"];
    accessibilityLabel: string;
    onPress: () => void;
  };
};

// Back button, centered title and an optional action, from the Figma "top-bar" layer.
export function ScreenTopBar({ title, action }: ScreenTopBarProps) {
  return (
    <View style={styles.container}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Go back"
        onPress={() => router.back()}
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}
      >
        <Image source={require("@/assets/images/arrow-left.svg")} style={styles.icon} />
      </Pressable>
      <Text accessibilityRole="header" style={styles.title}>
        {title}
      </Text>
      {action ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={action.accessibilityLabel}
          onPress={action.onPress}
          style={({ pressed }) => [styles.button, pressed && styles.pressed]}
        >
          <Image source={action.icon} style={styles.icon} />
        </Pressable>
      ) : (
        // As wide as the back button, so the title stays centered.
        <View style={styles.spacer} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  button: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.slate800,
  },
  pressed: {
    opacity: 0.7,
  },
  icon: {
    width: 22,
    height: 22,
  },
  spacer: {
    width: 48,
  },
  title: {
    fontFamily: fonts.medium,
    fontSize: 16,
    color: colors.slate200,
  },
});
