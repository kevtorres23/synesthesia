import { Image } from "expo-image";
import { Redirect, router, useLocalSearchParams } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Button } from "@/components/Button";
import { colors, fonts } from "@/constants/theme";
import { currentUser } from "@/data/user";
import { formatDateRange, formatPrice } from "@/utils/format";
import { useSelectedPaymentMethod } from "@/utils/payment-store";

const SCREEN_PADDING = 25;
// Standard shipping: arrives 1 to 3 days after the order (placeholder rule).
const DELIVERY_MIN_DAYS = 1;
const DELIVERY_MAX_DAYS = 3;
// Rose/500 at 15% opacity (hex alpha 26), the halo around the check circle in Figma.
const HALO_COLOR = `${colors.rose500}26`;

function addDays(date: Date, days: number) {
  const copy = new Date(date);
  copy.setDate(copy.getDate() + days);
  return copy;
}

// "Payment successful" screen (Figma frame 46:316), shown after Pay now on Checkout.
// It lives outside (tabs) so it covers the tab bar, like Album Details.
export default function OrderSuccess() {
  const insets = useSafeAreaInsets();
  // Route params always arrive as strings: Checkout passes the order this way
  // because the cart is already empty by the time this screen renders.
  const { orderNumber, totalCents } = useLocalSearchParams<{
    orderNumber: string;
    totalCents: string;
  }>();
  const total = Number(totalCents);
  // Hooks go before the early return below: same order on every render.
  const card = useSelectedPaymentMethod();

  // Opened without an order (e.g. a deep link): nothing to confirm.
  if (!orderNumber || !Number.isFinite(total)) return <Redirect href="/home" />;

  const firstName = currentUser.name.split(" ")[0];
  const today = new Date();
  const delivery = formatDateRange(
    addDays(today, DELIVERY_MIN_DAYS),
    addDays(today, DELIVERY_MAX_DAYS),
  );

  const receiptRows = [
    { label: "Order", value: `#${orderNumber}` },
    { label: "Paid with", value: `${card.brand} •••• ${card.last4}` },
    { label: "Delivery", value: `Standard · ${delivery}` },
  ];

  return (
    <ScrollView
      style={styles.screen}
      // We add the safe-area insets ourselves, the same on iOS and Android.
      contentInsetAdjustmentBehavior="never"
      contentContainerStyle={[
        styles.content,
        { paddingTop: insets.top + 48, paddingBottom: insets.bottom + 40 },
      ]}
    >
      <StatusBar style="light" />

      <View style={styles.halo}>
        <View style={styles.circle}>
          <Image source={require("@/assets/images/check.svg")} style={styles.check} />
        </View>
      </View>

      <View style={styles.message}>
        <Text style={styles.title}>Payment successful</Text>
        <Text style={styles.body}>
          Thanks, {firstName}! Your albums are on their way. We sent the receipt to your email.
        </Text>
      </View>

      <View style={styles.receipt}>
        {receiptRows.map((row) => (
          <View key={row.label} style={styles.row}>
            <Text style={styles.rowLabel}>{row.label}</Text>
            <Text style={styles.rowValue}>{row.value}</Text>
          </View>
        ))}
        <View style={styles.divider} />
        <View style={styles.row}>
          <Text style={styles.totalLabel}>Total paid</Text>
          <Text style={styles.totalValue}>{formatPrice(total)}</Text>
        </View>
      </View>

      <Button
        label="Keep shopping"
        variant="secondary"
        style={styles.action}
        // Pops this screen and lands on the Home tab.
        onPress={() => router.dismissTo("/home")}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.slate900,
  },
  content: {
    alignItems: "center",
    gap: 24,
    paddingHorizontal: SCREEN_PADDING,
  },

  // Check icon: a rose circle inside a faint rose halo.
  halo: {
    width: 128,
    height: 128,
    borderRadius: 64,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: HALO_COLOR,
  },
  circle: {
    width: 88,
    height: 88,
    borderRadius: 44,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.rose500,
  },
  check: {
    width: 44,
    height: 44,
  },

  message: {
    alignItems: "center",
    gap: 8,
  },
  title: {
    fontFamily: fonts.semiBold,
    fontSize: 26,
    color: colors.slate50,
  },
  body: {
    fontFamily: fonts.light,
    fontSize: 16,
    lineHeight: 22, // 1.4 × 16 in Figma
    color: colors.slate300,
    textAlign: "center",
  },

  // Receipt card (same look as the order summary on Cart and Checkout).
  receipt: {
    alignSelf: "stretch",
    gap: 14,
    padding: 20,
    borderRadius: 20,
    backgroundColor: colors.slate800,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  rowLabel: {
    fontFamily: fonts.light,
    fontSize: 14,
    color: colors.slate300,
  },
  rowValue: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.slate100,
  },
  divider: {
    height: 1,
    backgroundColor: colors.slate700,
  },
  totalLabel: {
    fontFamily: fonts.medium,
    fontSize: 16,
    color: colors.slate50,
  },
  totalValue: {
    fontFamily: fonts.semiBold,
    fontSize: 20,
    color: colors.slate50,
  },

  action: {
    alignSelf: "stretch",
  },
});
