import { Image } from "expo-image";
import { StyleSheet, Text, View } from "react-native";

import { colors, fonts } from "@/constants/theme";
import type { PaymentMethod } from "@/data/user";

type CardBrandProps = {
  brand: PaymentMethod["brand"];
  /** "md" on the Checkout card row, "sm" on the payment method sheet. */
  size?: "md" | "sm";
};

// Visa's brand navy, used only on the Visa badge: not part of our palette.
const VISA_NAVY = "#1A1F70";

// Small white card-brand badge from Figma: "VISA" as text, Mastercard as its logo.
export function CardBrand({ brand, size = "md" }: CardBrandProps) {
  return (
    <View style={[styles.badge, size === "sm" ? styles.sm : styles.md]}>
      {brand === "Visa" ? (
        <Text style={[styles.visa, size === "sm" && styles.visaSm]}>VISA</Text>
      ) : (
        // The logo SVG is the 44×30 "sm" badge itself (white background included).
        <Image source={require("@/assets/images/mastercard.svg")} style={styles.logo} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 6,
    backgroundColor: colors.slate50,
  },
  md: {
    width: 48,
    height: 32,
  },
  sm: {
    width: 44,
    height: 30,
  },
  visa: {
    fontFamily: fonts.semiBold,
    fontSize: 12,
    color: VISA_NAVY,
  },
  visaSm: {
    fontSize: 11,
  },
  logo: {
    width: 44,
    height: 30,
  },
});
