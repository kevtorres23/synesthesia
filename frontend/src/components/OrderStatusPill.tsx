import { StyleSheet, Text, View } from "react-native";

import { colors, fonts } from "@/constants/theme";
import type { OrderStatus } from "@/data/orders";

// Order state pill, from the Figma "Order Status" component.
export function OrderStatusPill({ status }: { status: OrderStatus }) {
  const { pill, label } = variants[status];
  return (
    <View style={[styles.container, pill]}>
      <Text style={[styles.label, label]}>{status}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
    // Every variant keeps a border so all the pills are the same height.
    borderWidth: 1,
    borderColor: "transparent",
  },
  label: {
    fontFamily: fonts.medium,
    fontSize: 12,
  },
  processing: {
    backgroundColor: colors.slate700,
  },
  processingLabel: {
    color: colors.slate100,
  },
  onItsWay: {
    backgroundColor: "rgba(244, 63, 94, 0.2)", // rose500 at 20%
  },
  onItsWayLabel: {
    color: colors.rose200,
  },
  delivered: {
    borderColor: colors.slate600,
  },
  deliveredLabel: {
    color: colors.slate200,
  },
  cancelled: {
    borderColor: colors.slate700,
  },
  cancelledLabel: {
    color: colors.slate400,
  },
});

// `satisfies` makes TypeScript complain here if a new status is added to
// OrderStatus without giving it a look.
const variants = {
  Processing: { pill: styles.processing, label: styles.processingLabel },
  "On its way": { pill: styles.onItsWay, label: styles.onItsWayLabel },
  Delivered: { pill: styles.delivered, label: styles.deliveredLabel },
  Cancelled: { pill: styles.cancelled, label: styles.cancelledLabel },
} satisfies Record<OrderStatus, object>;
