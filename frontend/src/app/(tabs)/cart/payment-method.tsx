import { Image } from "expo-image";
import { router } from "expo-router";
import { useState } from "react";
import { Platform, Pressable, StyleSheet, Text, View } from "react-native";
import { Button } from "@/components/Button";
import { CardBrand } from "@/components/CardBrand";
import { colors, fonts } from "@/constants/theme";
import { currentUser } from "@/data/user";
import { usePayment } from "@/utils/payment-store";
import { useHideTabBar } from "@/utils/tab-bar";

/** 8, 2028 → "08/28" */
function formatExpiry(month: number, year: number) {
  return `${String(month).padStart(2, "0")}/${String(year).slice(-2)}`;
}

// "Select payment method" sheet (Figma frame 46:208), opened from Checkout's
// card row. It's a route shown as a native bottom sheet: see cart/_layout.tsx.
// Once Stripe is set up, Stripe's own PaymentSheet will replace this screen.
export default function PaymentMethodSheet() {
  // Checkout loses focus while the sheet is open: keep the tab bar hidden.
  useHideTabBar();

  const selectedId = usePayment((state) => state.selectedId);
  const select = usePayment((state) => state.select);
  // A draft choice: it's only saved when the user taps Continue. Closing the
  // sheet (X, swipe down, tapping outside) keeps the previous card.
  const [draftId, setDraftId] = useState(selectedId);

  function onContinue() {
    select(draftId);
    router.back();
  }

  return (
    <View style={styles.sheet}>
      <View style={styles.handle} />

      <View style={styles.header}>
        <Text style={styles.title}>Select payment method</Text>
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

      {/* TODO: Apple Pay / Google Pay through Stripe's PlatformPayButton */}
      <Pressable
        accessibilityRole="button"
        style={({ pressed }) => [styles.platformPay, pressed && styles.pressed]}
      >
        <Text style={styles.platformPayLabel}>
          {Platform.OS === "ios" ? "Apple Pay" : "Google Pay"}
        </Text>
      </Pressable>

      <View style={styles.orDivider}>
        <View style={styles.line} />
        <Text style={styles.orText}>or pay with a card</Text>
        <View style={styles.line} />
      </View>

      {currentUser.paymentMethods.map((card) => {
        const isSelected = card.id === draftId;
        return (
          <Pressable
            key={card.id}
            accessibilityRole="radio"
            accessibilityState={{ checked: isSelected }}
            accessibilityLabel={`${card.brand} ending in ${card.last4}`}
            onPress={() => setDraftId(card.id)}
            style={({ pressed }) => [
              styles.option,
              isSelected && styles.optionSelected,
              pressed && styles.pressed,
            ]}
          >
            <CardBrand brand={card.brand} size="sm" />
            <View style={styles.optionText}>
              <Text style={styles.optionTitle}>
                {card.brand} •••• {card.last4}
              </Text>
              <Text style={styles.optionHint}>
                Expires {formatExpiry(card.expMonth, card.expYear)}
              </Text>
            </View>
            {isSelected && (
              <View style={styles.selectedBadge}>
                <Image source={require("@/assets/images/check-small.svg")} style={styles.selectedIcon} />
              </View>
            )}
          </Pressable>
        );
      })}

      {/* TODO: add cards with Stripe (never collect card numbers ourselves) */}
      <Pressable
        accessibilityRole="button"
        style={({ pressed }) => [styles.option, styles.addCard, pressed && styles.pressed]}
      >
        <Image source={require("@/assets/images/plus-rose.svg")} style={styles.plus} />
        <Text style={styles.optionTitle}>Add new card</Text>
      </Pressable>

      <Button label="Continue" style={styles.continue} onPress={onContinue} />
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

  platformPay: {
    alignSelf: "stretch",
    height: 50,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.slate700,
    backgroundColor: colors.slate950,
  },
  platformPayLabel: {
    fontFamily: fonts.semiBold,
    fontSize: 17,
    color: colors.white,
  },

  orDivider: {
    alignSelf: "stretch",
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: colors.slate700,
  },
  orText: {
    fontFamily: fonts.regular,
    fontSize: 13,
    color: colors.slate400,
  },

  // Saved card options and "Add new card".
  option: {
    alignSelf: "stretch",
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.slate700,
    backgroundColor: colors.slate900,
  },
  optionSelected: {
    borderWidth: 1.5,
    borderColor: colors.rose500,
  },
  optionText: {
    flex: 1,
    gap: 2,
  },
  optionTitle: {
    fontFamily: fonts.medium,
    fontSize: 15,
    color: colors.slate50,
  },
  optionHint: {
    fontFamily: fonts.light,
    fontSize: 13,
    color: colors.slate400,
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
  addCard: {
    gap: 12,
    borderStyle: "dashed",
    borderColor: colors.slate600,
    backgroundColor: "transparent",
  },
  plus: {
    width: 20,
    height: 20,
  },

  continue: {
    alignSelf: "stretch",
  },
});
