import { Image } from "expo-image";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { colors, fonts } from "@/constants/theme";
import type { Album, Format } from "@/data/albums";
import { formatPrice } from "@/utils/format";

type WishlistItemProps = {
  album: Album;
  format: Format;
  onRemove: () => void;
  onAddToCart: () => void;
};

// Saved album row from the Figma "Wishlist Item" component: the filled heart
// removes it from the wishlist, the rose cart button adds it to the cart.
// Albums on sale also show their old price, struck through.
export function WishlistItem({ album, format, onRemove, onAddToCart }: WishlistItemProps) {
  return (
    <View style={styles.card}>
      <Image source={album.cover} style={styles.cover} contentFit="cover" />

      <View style={styles.info}>
        <View style={styles.heading}>
          <Text style={styles.title} numberOfLines={1}>
            {album.title}
          </Text>
          <Text style={styles.subtitle} numberOfLines={1}>
            {album.artist} · {format}
          </Text>
        </View>

        <View style={styles.priceRow}>
          <View style={styles.priceGroup}>
            <Text style={styles.price}>{formatPrice(album.priceCents)}</Text>
            {album.compareAtPriceCents !== undefined && (
              <Text
                style={styles.oldPrice}
                accessibilityLabel={`Was ${formatPrice(album.compareAtPriceCents)}`}
              >
                {formatPrice(album.compareAtPriceCents)}
              </Text>
            )}
          </View>

          <View style={styles.actions}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Remove ${album.title} from wishlist`}
              onPress={onRemove}
              hitSlop={4}
              style={({ pressed }) => [styles.actionButton, styles.remove, pressed && styles.pressed]}
            >
              <Image source={require("@/assets/images/heart-filled.svg")} style={styles.actionIcon} />
            </Pressable>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Add ${album.title} to cart`}
              onPress={onAddToCart}
              hitSlop={4}
              style={({ pressed }) => [styles.actionButton, styles.addToCart, pressed && styles.pressed]}
            >
              <Image source={require("@/assets/images/shopping-cart.svg")} style={styles.actionIcon} />
            </Pressable>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    paddingLeft: 12,
    paddingRight: 16,
    paddingVertical: 12,
    borderRadius: 20,
    backgroundColor: colors.slate800,
  },
  cover: {
    width: 84,
    height: 84,
    borderRadius: 14,
  },
  info: {
    flex: 1,
    gap: 8,
  },
  heading: {
    gap: 2,
  },
  title: {
    fontFamily: fonts.medium,
    fontSize: 16,
    color: colors.slate50,
  },
  subtitle: {
    fontFamily: fonts.light,
    fontSize: 14,
    color: colors.slate400,
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  priceGroup: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: 6,
  },
  price: {
    fontFamily: fonts.semiBold,
    fontSize: 18,
    color: colors.slate50,
  },
  oldPrice: {
    fontFamily: fonts.light,
    fontSize: 14,
    color: colors.slate500,
    textDecorationLine: "line-through",
  },
  actions: {
    flexDirection: "row",
    gap: 8,
  },
  actionButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  remove: {
    borderWidth: 1,
    borderColor: colors.slate700,
    backgroundColor: colors.slate900,
  },
  addToCart: {
    backgroundColor: colors.rose500,
  },
  pressed: {
    opacity: 0.7,
  },
  actionIcon: {
    width: 18,
    height: 18,
  },
});
