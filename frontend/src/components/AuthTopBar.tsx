import { Image } from "expo-image";
import { router } from "expo-router";
import { Pressable, StyleSheet, View } from "react-native";

import { colors } from "@/constants/theme";

// Back button and centered logo, shared by Log In and Sign Up.
export function AuthTopBar() {
  return (
    <View style={styles.container}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Go back"
        // `dismissTo` instead of `back`: it always lands on the welcome screen,
        // even when the app was opened directly on this one (e.g. by a deep link).
        onPress={() => router.dismissTo("/")}
        style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}
      >
        <Image source={require("@/assets/images/arrow-left.svg")} style={styles.backIcon} />
      </Pressable>
      <Image
        source={require("@/assets/images/synesthesia-logo.svg")}
        style={styles.logo}
        accessibilityLabel="Synesthesia logo"
      />
      {/* As wide as the back button, so the logo stays centered. */}
      <View style={styles.spacer} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignSelf: "stretch",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  backButton: {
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
  backIcon: {
    width: 22,
    height: 22,
  },
  logo: {
    width: 36,
    height: 34.1,
  },
  spacer: {
    width: 48,
  },
});
