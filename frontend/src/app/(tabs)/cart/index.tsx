import { Image } from "expo-image";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
  Alert,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Button } from "@/components/Button";
import { CartItem } from "@/components/CartItem";
import { colors, fonts } from "@/constants/theme";
import { albums } from "@/data/albums";
import { useCart } from "@/utils/cart-store";
import { formatPrice } from "@/utils/format";

const SCREEN_PADDING = 25;

// Placeholder pricing rules until checkout runs through Stripe/Supabase.
// 8% matches the Figma numbers ($5.76 of taxes on a $71.96 subtotal).
const SHIPPING_CENTS = 499;
const TAX_RATE = 0.08;

function pluralize(count: number, word: string) {
  return `${count} ${word}${count === 1 ? "" : "s"}`;
}

export default function Cart() {
  const insets = useSafeAreaInsets();
  const cartList = useCart((state) => state.albumList);
  const increaseQuantity = useCart((state) => state.increaseQuantity);
  const decreaseQuantity = useCart((state) => state.decreaseQuantity);
  const clearCart = useCart((state) => state.clearCart);
  const [promoCode, setPromoCode] = useState("");

  // The store only keeps ids: join each line with the catalog to get the
  // title, cover and price. Lines whose album no longer exists are skipped.
  const lines = cartList.flatMap((item) => {
    const album = albums.find((a) => a.id === item.id);
    return album ? [{ ...item, album }] : [];
  });

  const itemCount = lines.reduce((sum, line) => sum + line.quantity, 0);
  const subtotal = lines.reduce((sum, line) => sum + line.album.priceCents * line.quantity, 0);
  const taxes = Math.round(subtotal * TAX_RATE);
  const total = subtotal + SHIPPING_CENTS + taxes;

  const summaryRows = [
    { label: `Subtotal (${pluralize(itemCount, "item")})`, value: subtotal },
    { label: "Shipping", value: SHIPPING_CENTS },
    { label: "Taxes", value: taxes },
  ];

  function onClearCart() {
    Alert.alert("Clear cart?", "This removes every album from your cart.", [
      { text: "Cancel", style: "cancel" },
      { text: "Clear", style: "destructive", onPress: clearCart },
    ]);
  }

  return (
    // Same top inset handling as Home: see the comment in home/index.tsx.
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[
        styles.content,
        { paddingTop: (Platform.OS === "android" ? insets.top : 0) + 16 },
      ]}
      keyboardDismissMode="on-drag"
      keyboardShouldPersistTaps="handled"
    >
      <StatusBar style="light" />

      <View style={styles.topBar}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Go to home"
          onPress={() => router.navigate("/home")}
          style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}
        >
          <Image source={require("@/assets/images/arrow-left.svg")} style={styles.icon} />
        </Pressable>
        <Text style={styles.topBarTitle}>My cart</Text>
        {lines.length > 0 ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Clear cart"
            onPress={onClearCart}
            style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}
          >
            <Image source={require("@/assets/images/trash.svg")} style={styles.icon} />
          </Pressable>
        ) : (
          // Keeps the title centered when the trash button is hidden.
          <View style={styles.iconButtonSpacer} />
        )}
      </View>

      {lines.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.sectionTitle}>Your cart is empty</Text>
          <Text style={styles.emptyText}>Albums you add will show up here.</Text>
          <Button label="Browse albums" variant="ghost" onPress={() => router.navigate("/home")} />
        </View>
      ) : (
        <>
          <View style={styles.items}>
            <View style={styles.itemsHeader}>
              <Text style={styles.sectionTitle}>Your albums</Text>
              <Text style={styles.itemsCount}>{pluralize(lines.length, "item")}</Text>
            </View>
            {lines.map((line) => (
              <CartItem
                key={`${line.id}-${line.format}`}
                album={line.album}
                format={line.format}
                quantity={line.quantity}
                onIncrease={() => increaseQuantity(line.id, line.format)}
                onDecrease={() => decreaseQuantity(line.id, line.format)}
              />
            ))}
          </View>

          <View style={styles.promo}>
            <Image source={require("@/assets/images/tag.svg")} style={styles.promoIcon} />
            <TextInput
              style={styles.promoInput}
              value={promoCode}
              onChangeText={setPromoCode}
              placeholder="Promo code"
              placeholderTextColor={colors.slate400}
              autoCapitalize="characters"
              autoCorrect={false}
            />
            {/* TODO: validate promo codes once Supabase is set up */}
            <Button label="Apply" variant="secondary" />
          </View>

          <View style={styles.summary}>
            <Text style={styles.summaryTitle}>Order summary</Text>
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

          {/* TODO: navigate to the Checkout screen (Figma frame 45:210) once it's built */}
          <Button label={`Checkout · ${formatPrice(total)}`} style={styles.checkout} />
        </>
      )}
    </ScrollView>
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

  // Top bar: back button, title, clear-cart button.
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

  sectionTitle: {
    fontFamily: fonts.medium,
    fontSize: 20,
    color: colors.slate50,
  },

  // Empty state.
  empty: {
    alignItems: "center",
    gap: 8,
    paddingTop: 60,
  },
  emptyText: {
    fontFamily: fonts.light,
    fontSize: 14,
    color: colors.slate400,
    marginBottom: 8,
  },

  // Cart lines.
  items: {
    gap: 12,
  },
  itemsHeader: {
    flexDirection: "row",
    alignItems: "baseline",
    justifyContent: "space-between",
  },
  itemsCount: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.slate400,
  },

  // Promo code field.
  promo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingLeft: 20,
    paddingRight: 6,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.slate700,
    backgroundColor: colors.slate800,
  },
  promoIcon: {
    width: 20,
    height: 20,
  },
  promoInput: {
    flex: 1,
    fontFamily: fonts.light,
    fontSize: 16,
    color: colors.slate50,
    padding: 0,
  },

  // Order summary card.
  summary: {
    gap: 14,
    padding: 20,
    borderRadius: 20,
    backgroundColor: colors.slate800,
  },
  summaryTitle: {
    fontFamily: fonts.medium,
    fontSize: 18,
    color: colors.slate50,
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

  checkout: {
    paddingVertical: 16,
  },
});
