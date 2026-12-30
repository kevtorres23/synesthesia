import { Image } from "expo-image";
import { StyleSheet, Text, View } from "react-native";

import { OrderStatusPill } from "@/components/OrderStatusPill";
import { colors, fonts } from "@/constants/theme";
import type { Order } from "@/data/orders";
import { pluralize } from "@/utils/cart-summary";
import { formatDate, formatPrice } from "@/utils/format";

const MAX_COVERS = 3;

// One order in the My orders list, from the Figma "Order Card" component.
export function OrderCard({ order }: { order: Order }) {
  const itemCount = order.items.reduce((sum, item) => sum + item.quantity, 0);
  const covers = order.items.slice(0, MAX_COVERS);

  return (
    // `accessible` makes screen readers read the card as one element.
    <View accessible style={styles.container}>
      <View style={styles.heading}>
        <View style={styles.info}>
          <Text style={styles.number}>#{order.number}</Text>
          <Text style={styles.details}>
            {formatDate(new Date(order.placedAt))} · {pluralize(itemCount, "item")}
          </Text>
        </View>
        <OrderStatusPill status={order.status} />
      </View>

      <View style={styles.footer}>
        <View style={styles.covers}>
          {covers.map(({ album }, index) => (
            <Image
              key={album.id}
              source={album.cover}
              style={[styles.cover, index > 0 && styles.coverOverlap]}
              contentFit="cover"
            />
          ))}
        </View>
        <Text style={styles.total}>{formatPrice(order.totalCents)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 16,
    paddingHorizontal: 20,
    paddingVertical: 18,
    borderRadius: 20,
    backgroundColor: colors.slate800,
  },
  heading: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 12,
  },
  info: {
    // Long text wraps instead of pushing the status pill out of the card.
    flexShrink: 1,
    gap: 4,
  },
  number: {
    fontFamily: fonts.medium,
    fontSize: 16,
    color: colors.slate50,
  },
  details: {
    fontFamily: fonts.light,
    fontSize: 14,
    color: colors.slate300,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  covers: {
    flexDirection: "row",
  },
  cover: {
    width: 52,
    height: 52,
    borderRadius: 12,
    // Same color as the card, so overlapping covers look cut out.
    borderWidth: 2,
    borderColor: colors.slate800,
  },
  coverOverlap: {
    marginLeft: -12,
  },
  total: {
    fontFamily: fonts.semiBold,
    fontSize: 18,
    color: colors.slate50,
  },
});
