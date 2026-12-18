import { Image } from "expo-image";
import { Link } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Button } from "@/components/Button";
import { colors, fonts } from "@/constants/theme";

export default function Initial() {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom + 30 }]}>
      <StatusBar style="light" />

      <Image
        source={require("@/assets/images/initial-hero.png")}
        style={styles.hero}
        contentFit="cover"
      />

      <View style={styles.content}>
        <View style={styles.brand}>
          <Image
            source={require("@/assets/images/synesthesia-logo.svg")}
            style={styles.logo}
            accessibilityLabel="Synesthesia logo"
          />
          <Text style={styles.title}>Synesthesia</Text>
        </View>

        <Text style={styles.subtitle}>
          Hidden gems for music lovers like you. Discover it all!
        </Text>

        {/* `replace` so the back gesture on Home doesn't return to this welcome screen */}
        <Link href="/(tabs)/(home)/" replace asChild>
          <Button label="Entrar a la app" />
        </Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    gap: 50,
    backgroundColor: colors.slate900,
  },
  hero: {
    // Grows to the design's 500px on tall phones, shrinks on short ones
    // so the content below always stays on screen.
    flex: 1,
    maxHeight: 500,
    width: "100%",
    borderBottomLeftRadius: 35,
    borderBottomRightRadius: 35,
  },
  content: {
    width: "100%",
    alignItems: "center",
    gap: 25,
    paddingHorizontal: 30,
  },
  brand: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 15,
  },
  logo: {
    width: 50,
    height: 47.36,
  },
  title: {
    fontFamily: fonts.semiBold,
    fontSize: 36,
    color: colors.white,
  },
  subtitle: {
    maxWidth: 295,
    fontFamily: fonts.regular,
    fontSize: 18,
    lineHeight: 18 * 1.3,
    textAlign: "center",
    color: colors.slate200,
  },
});
