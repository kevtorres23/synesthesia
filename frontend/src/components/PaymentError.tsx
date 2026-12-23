import { Image } from "expo-image";
import { Platform, Pressable, StyleSheet, Text, View } from "react-native";
import { colors, fonts } from "@/constants/theme";

const PLATFORM_PAY = Platform.OS === "ios" ? "Apple Pay" : "Google Pay";
const DEFAULT_MESSAGE = `Your bank didn't approve this payment. Try another card or pay with ${PLATFORM_PAY}. You weren't charged.`;

type PaymentErrorProps = {
  onChangePaymentMethod: () => void;
  // TODO: pass Stripe's real decline reason here (for example insufficient
  // funds versus a generic decline), mapped to a friendly message.
  message?: string;
};

// "Your card was declined" banner, shown under Checkout's card row when a
// payment fails (Figma node 50:275).
export function PaymentError({ onChangePaymentMethod, message = DEFAULT_MESSAGE }: PaymentErrorProps) {
  return (
    // "alert" + a live region make screen readers announce the error as it appears.
    <View accessibilityRole="alert" accessibilityLiveRegion="polite" style={styles.container}>
      <Image source={require("@/assets/images/circle-alert.svg")} style={styles.icon} />
      <View style={styles.text}>
        <Text style={styles.title}>Your card was declined</Text>
        <Text style={styles.message}>{message}</Text>
        <Pressable
          accessibilityRole="button"
          onPress={onChangePaymentMethod}
          hitSlop={8}
          style={styles.linkButton}
        >
          {({ pressed }) => (
            <Text style={[styles.link, pressed && styles.pressed]}>Change payment method</Text>
          )}
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 16,
    borderWidth: 1,
    // colors.rose500 (#F43F5E) at 40% and 12% opacity, as in Figma.
    borderColor: "rgba(244, 63, 94, 0.4)",
    backgroundColor: "rgba(244, 63, 94, 0.12)",
  },
  icon: {
    width: 20,
    height: 20,
  },
  text: {
    flex: 1,
    gap: 4,
  },
  title: {
    fontFamily: fonts.medium,
    fontSize: 15,
    color: colors.slate50,
  },
  message: {
    fontFamily: fonts.light,
    fontSize: 13,
    lineHeight: 18, // 1.4 × 13
    color: colors.slate300,
  },
  // Only as wide as its label, so tapping the empty space beside it does nothing.
  linkButton: {
    alignSelf: "flex-start",
  },
  link: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.rose500,
  },
  pressed: {
    opacity: 0.7,
  },
});
