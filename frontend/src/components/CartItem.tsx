import { Image } from "expo-image";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { colors, fonts } from "@/constants/theme";
import type { Album, Format } from "@/data/albums";
import { formatPrice } from "@/utils/format";

type CartItemProps = {
  album: Album;
  format: Format;
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
};

// Cart line from the Figma "Cart Item" component: cover, title, artist and
// format, line price (unit price × quantity) and a quantity stepper.
export function CartItem({ album, format, quantity, onIncrease, onDecrease }: CartItemProps) {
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
          <Text style={styles.price}>{formatPrice(album.priceCents * quantity)}</Text>

          <View style={styles.stepper}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={
                quantity === 1 ? `Remove ${album.title} from cart` : `Decrease quantity of ${album.title}`
              }
              onPress={onDecrease}
              hitSlop={6}
              style={({ pressed }) => [styles.stepButton, styles.decrease, pressed && styles.pressed]}
            >
              <Image source={require("@/assets/images/minus.svg")} style={styles.stepIcon} />
            </Pressable>
            <Text style={styles.quantity}>{quantity}</Text>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Increase quantity of ${album.title}`}
              onPress={onIncrease}
              hitSlop={6}
              style={({ pressed }) => [styles.stepButton, styles.increase, pressed && styles.pressed]}
            >
              <Image source={require("@/assets/images/plus.svg")} style={styles.stepIcon} />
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
  price: {
    fontFamily: fonts.semiBold,
    fontSize: 18,
    color: colors.slate50,
  },
  stepper: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 4,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.slate700,
    backgroundColor: colors.slate900,
  },
  stepButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  decrease: {
    backgroundColor: colors.slate700,
  },
  increase: {
    backgroundColor: colors.rose500,
  },
  pressed: {
    opacity: 0.7,
  },
  stepIcon: {
    width: 14,
    height: 14,
  },
  quantity: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.slate50,
  },
});
