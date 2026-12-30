import { Image } from "expo-image";
import { Redirect, router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Button } from "@/components/Button";
import { CardBrand } from "@/components/CardBrand";
import { PaymentError } from "@/components/PaymentError";
import { colors, fonts } from "@/constants/theme";
import { useAddress } from "@/utils/address-store";
import { useCart } from "@/utils/cart-store";
import { pluralize, useCartSummary } from "@/utils/cart-summary";
import { formatPrice } from "@/utils/format";
import { useSelectedPaymentMethod } from "@/utils/payment-store";
import { useHideTabBar } from "@/utils/tab-bar";

const SCREEN_PADDING = 25;
const MAX_THUMBNAILS = 3;
const PAY_BAR_HEIGHT = 80;
const PAY_BAR_MARGIN = 16;

export default function Checkout() {
  const insets = useSafeAreaInsets();
  const { lines, itemCount, subtotal, shipping, taxes, total } = useCartSummary();
  const clearCart = useCart((state) => state.clearCart);
  const address = useAddress((state) => state.address);
  const card = useSelectedPaymentMethod();
  // We store which card was declined, not just "it failed". Then the error
  // goes away by itself when another card is picked on the sheet, with no
  // useEffect to keep two pieces of state in sync.
  const [declinedCardId, setDeclinedCardId] = useState<string | null>(null);
  const paymentFailed = declinedCardId === card.id;

  // The Figma frame has no tab bar, and hiding it keeps the pay bar clear.
  useHideTabBar();

  // Nothing to pay for (deep link, or the cart was emptied): back to the cart.
  // This comes after every hook call: hooks must run in the same order each render.
  if (lines.length === 0) return <Redirect href="/cart" />;

  const summaryRows = [
    { label: `Subtotal (${pluralize(itemCount, "item")})`, value: subtotal },
    { label: "Shipping", value: shipping },
    { label: "Taxes", value: taxes },
  ];

  // Same album in two formats = two cart lines but one cover.
  const covers = [...new Map(lines.map((line) => [line.id, line.album])).values()];
  const thumbnails = covers.slice(0, MAX_THUMBNAILS);

  // Fake payment until Stripe is set up: the Mastercard is always declined and
  // the Visa always succeeds (a bit like Stripe's test card numbers).
  function onPay() {
    // TODO: replace this with the result of Stripe's presentPaymentSheet().
    // It resolves with an `error` (its `code` is "Failed" for a decline, or
    // "Canceled" if the user closed the sheet, which shouldn't show this error).
    if (card.id === "mastercard-5555") {
      setDeclinedCardId(card.id);
      return;
    }

    // Placeholder order number: Supabase will create the real order.
    const orderNumber = `SY-${Math.floor(10000 + Math.random() * 90000)}`;
    // Order matters: first take Checkout off the cart stack (back to Cart),
    // then show the success screen, and only then empty the cart. Emptying it
    // first would make this screen render its <Redirect> mid-navigation.
    router.dismissAll();
    router.push({ pathname: "/order-success", params: { orderNumber, totalCents: total } });
    clearCart();
  }

  // Android already pads the bottom safe area for tab screens; iOS doesn't.
  const payBarBottom = (Platform.OS === "ios" ? insets.bottom : 0) + PAY_BAR_MARGIN;

  return (
    <View style={styles.screen}>
      <StatusBar style="light" />

      {/* Unlike Cart and Home, this ScrollView isn't the screen's root view (the
          pay bar sits next to it), so iOS doesn't add the safe-area insets for us.
          We turn that off and add the top inset ourselves on both platforms. */}
      <ScrollView
        contentInsetAdjustmentBehavior="never"
        contentContainerStyle={[
          styles.content,
          {
            paddingTop: insets.top + 16,
            // Leave room so the last content can scroll above the floating pay bar.
            paddingBottom: payBarBottom + PAY_BAR_HEIGHT + 28,
          },
        ]}
      >
        <View style={styles.topBar}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Back to cart"
            onPress={() => router.back()}
            style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}
          >
            <Image source={require("@/assets/images/arrow-left.svg")} style={styles.icon} />
          </Pressable>
          <Text style={styles.topBarTitle}>Checkout</Text>
          {/* Keeps the title centered. */}
          <View style={styles.iconButtonSpacer} />
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Shipping address</Text>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Edit shipping address"
              onPress={() => router.push("/cart/edit-address")}
              hitSlop={8}
            >
              {({ pressed }) => <Text style={[styles.link, pressed && styles.pressed]}>Edit</Text>}
            </Pressable>
          </View>
          <View style={[styles.card, styles.addressCard]}>
            <View style={styles.iconBubble}>
              <Image source={require("@/assets/images/map-pin.svg")} style={styles.mapPin} />
            </View>
            <View style={styles.address}>
              <Text style={styles.cardTitle}>{address.name}</Text>
              <Text style={styles.addressLine}>
                {address.line2 ? `${address.line1}, ${address.line2}` : address.line1}
              </Text>
              <Text style={styles.addressLine}>
                {address.city}, {address.region} {address.postalCode} · {address.country}
              </Text>
              <Text style={styles.addressLine}>{address.phone}</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Payment</Text>
            <View style={styles.secured}>
              <Image source={require("@/assets/images/lock.svg")} style={styles.lock} />
              <Text style={styles.securedText}>Secured by Stripe</Text>
            </View>
          </View>
          <Pressable
            accessibilityRole="button"
            onPress={() => router.push("/cart/payment-method")}
            accessibilityLabel={`${card.brand} ending in ${card.last4}. Change payment method`}
            style={({ pressed }) => [
              styles.card,
              styles.paymentCard,
              paymentFailed && styles.paymentCardError,
              pressed && styles.pressed,
            ]}
          >
            <CardBrand brand={card.brand} />
            <View style={styles.cardInfo}>
              <Text style={styles.cardTitle}>
                {card.brand} •••• {card.last4}
              </Text>
              <Text style={styles.cardHint}>Tap to change payment method</Text>
            </View>
            <Image source={require("@/assets/images/chevron-right.svg")} style={styles.chevron} />
          </Pressable>
          {paymentFailed && (
            <PaymentError onChangePaymentMethod={() => router.push("/cart/payment-method")} />
          )}
        </View>

        <View style={styles.summary}>
          <Text style={styles.sectionTitle}>Order summary</Text>
          <View style={styles.thumbnails}>
            {thumbnails.map((album) => (
              <Image key={album.id} source={album.cover} style={styles.thumbnail} contentFit="cover" />
            ))}
            <Text style={styles.thumbnailsCaption}>
              {pluralize(covers.length, "album")} · {pluralize(itemCount, "item")}
            </Text>
          </View>
          {summaryRows.map((row) => (
            <View key={row.label} style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>{row.label}</Text>
              <Text style={styles.summaryValue}>{formatPrice(row.value)}</Text>
            </View>
          ))}
          <View style={styles.divider} />
          <View style={styles.summaryRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>{formatPrice(total)}</Text>
          </View>
        </View>

        <Text style={styles.footnote}>
          Payments are processed securely by Stripe. Synesthesia never stores your card details.
        </Text>
      </ScrollView>

      <View style={[styles.payBar, { bottom: payBarBottom }]}>
        <View style={styles.payBarTotal}>
          <Text style={styles.payBarLabel}>Total</Text>
          <Text style={styles.payBarAmount}>{formatPrice(total)}</Text>
        </View>
        {/* TODO: pay with Stripe (PaymentSheet + a Supabase Edge Function) */}
        <Button label={paymentFailed ? "Try again" : "Pay now"} onPress={onPay} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.slate900,
  },
  content: {
    gap: 28,
    paddingHorizontal: SCREEN_PADDING,
  },
  pressed: {
    opacity: 0.7,
  },

  // Top bar: back button, title, spacer.
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  iconButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.slate800,
  },
  iconButtonSpacer: {
    width: 48,
    height: 48,
  },
  icon: {
    width: 22,
    height: 22,
  },
  topBarTitle: {
    fontFamily: fonts.medium,
    fontSize: 16,
    color: colors.slate200,
  },

  // Sections: a header row above a card.
  section: {
    gap: 12,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  sectionTitle: {
    fontFamily: fonts.medium,
    fontSize: 18,
    color: colors.slate50,
  },
  link: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.rose500,
  },
  card: {
    flexDirection: "row",
    gap: 14,
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderRadius: 20,
    backgroundColor: colors.slate800,
  },
  cardTitle: {
    fontFamily: fonts.medium,
    fontSize: 16,
    color: colors.slate50,
  },

  // Shipping address card.
  addressCard: {
    alignItems: "flex-start",
  },
  iconBubble: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.slate700,
  },
  mapPin: {
    width: 20,
    height: 20,
  },
  address: {
    flex: 1,
    gap: 4,
  },
  addressLine: {
    fontFamily: fonts.light,
    fontSize: 14,
    color: colors.slate300,
  },

  // Payment method card.
  secured: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  lock: {
    width: 14,
    height: 14,
  },
  securedText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.slate400,
  },
  paymentCard: {
    alignItems: "center",
  },
  paymentCardError: {
    borderWidth: 1.5,
    borderColor: colors.rose500,
  },
  cardInfo: {
    flex: 1,
    gap: 2,
  },
  cardHint: {
    fontFamily: fonts.light,
    fontSize: 13,
    color: colors.slate400,
  },
  chevron: {
    width: 20,
    height: 20,
  },

  // Order summary card (same look as the Cart screen's).
  summary: {
    gap: 14,
    padding: 20,
    borderRadius: 20,
    backgroundColor: colors.slate800,
  },
  thumbnails: {
    flexDirection: "row",
    alignItems: "center",
  },
  thumbnail: {
    width: 40,
    height: 40,
    marginRight: -10, // covers overlap like a fanned-out stack
    borderRadius: 10,
    borderWidth: 2,
    borderColor: colors.slate800,
  },
  thumbnailsCaption: {
    marginLeft: 24, // 34px gap in Figma, minus the last cover's -10px overlap
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.slate300,
  },
  summaryRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  summaryLabel: {
    fontFamily: fonts.light,
    fontSize: 14,
    color: colors.slate300,
  },
  summaryValue: {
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
    fontSize: 24,
    color: colors.slate50,
  },

  footnote: {
    fontFamily: fonts.light,
    fontSize: 12,
    color: colors.slate500,
    textAlign: "center",
  },

  // Floating pay bar.
  payBar: {
    position: "absolute",
    left: PAY_BAR_MARGIN,
    right: PAY_BAR_MARGIN,
    height: PAY_BAR_HEIGHT,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingLeft: 24,
    paddingRight: 12,
    borderRadius: 32,
    borderWidth: 1,
    borderColor: colors.slate700,
    backgroundColor: colors.slate800,
    boxShadow: "0px 12px 32px 0px rgba(2, 6, 23, 0.5)",
  },
  payBarTotal: {
    gap: 2,
  },
  payBarLabel: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.slate400,
  },
  payBarAmount: {
    fontFamily: fonts.semiBold,
    fontSize: 24,
    color: colors.slate50,
  },
});
