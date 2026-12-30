import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { colors, fonts } from "@/constants/theme";
import { countries } from "@/data/countries";
import { useHideTabBar } from "@/utils/tab-bar";

// Country list for Edit Address. Not in Figma: it follows the payment method
// sheet's look. It's a native bottom sheet too: see cart/_layout.tsx.
export default function CountrySheet() {
  const { selected } = useLocalSearchParams<{ selected?: string }>();

  // Edit Address loses focus while the sheet is open: keep the tab bar hidden.
  useHideTabBar();

  function onSelect(country: string) {
    // Goes back to the form that's already open and hands it the choice as a
    // param. `push` would open a second, empty copy of the form instead.
    router.dismissTo({ pathname: "/cart/edit-address", params: { country } });
  }

  return (
    <View style={styles.sheet}>
      <View style={styles.handle} />

      <View style={styles.header}>
        <Text accessibilityRole="header" style={styles.title}>
          Select country
        </Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Close"
          onPress={() => router.back()}
          hitSlop={8}
          style={({ pressed }) => [styles.close, pressed && styles.pressed]}
        >
          <Image source={require("@/assets/images/x.svg")} style={styles.closeIcon} />
        </Pressable>
      </View>

      <View accessibilityRole="radiogroup" style={styles.options}>
        {countries.map((country) => {
          const isSelected = country === selected;
          return (
            <Pressable
              key={country}
              accessibilityRole="radio"
              accessibilityState={{ checked: isSelected }}
              onPress={() => onSelect(country)}
              style={({ pressed }) => [
                styles.option,
                isSelected && styles.optionSelected,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.optionLabel}>{country}</Text>
              {isSelected && (
                <View style={styles.selectedBadge}>
                  <Image
                    source={require("@/assets/images/check-small.svg")}
                    style={styles.selectedIcon}
                  />
                </View>
              )}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  // No flex: 1 here: the sheet sizes itself to this content ("fitToContents").
  sheet: {
    alignItems: "center",
    gap: 16,
    paddingTop: 12,
    paddingBottom: 40,
    paddingHorizontal: 25,
    backgroundColor: colors.slate800,
  },
  pressed: {
    opacity: 0.7,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.slate600,
  },
  header: {
    alignSelf: "stretch",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: {
    fontFamily: fonts.medium,
    fontSize: 18,
    color: colors.slate50,
  },
  close: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.slate700,
  },
  closeIcon: {
    width: 16,
    height: 16,
  },
  options: {
    alignSelf: "stretch",
    gap: 8,
  },
  option: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    height: 50,
    paddingHorizontal: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.slate700,
    backgroundColor: colors.slate900,
  },
  optionSelected: {
    borderColor: colors.rose500,
  },
  optionLabel: {
    fontFamily: fonts.medium,
    fontSize: 15,
    color: colors.slate50,
  },
  selectedBadge: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.rose500,
  },
  selectedIcon: {
    width: 14,
    height: 14,
  },
});
