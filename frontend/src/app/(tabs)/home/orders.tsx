import { StatusBar } from "expo-status-bar";
import { Platform, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { OrderCard } from "@/components/OrderCard";
import { ScreenTopBar } from "@/components/ScreenTopBar";
import { colors, fonts } from "@/constants/theme";
import { type Order, orders } from "@/data/orders";
import { pluralize } from "@/utils/cart-summary";

function isInProgress(order: Order) {
  return order.status === "Processing" || order.status === "On its way";
}

// "My Orders" (Figma frame 139:635), opened from the Orders stat on Profile.
export default function Orders() {
  const insets = useSafeAreaInsets();

  // A section with no orders isn't shown.
  const sections = [
    { title: "In progress", orders: orders.filter(isInProgress) },
    { title: "Past orders", orders: orders.filter((order) => !isInProgress(order)) },
  ].filter((section) => section.orders.length > 0);

  return (
    // Same top inset handling as Home: see the comment in home/index.tsx.
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[
        styles.content,
        { paddingTop: (Platform.OS === "android" ? insets.top : 0) + 16 },
      ]}
    >
      <StatusBar style="light" />

      <ScreenTopBar title="My orders" />

      {sections.map((section) => (
        <View key={section.title} style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text accessibilityRole="header" style={styles.sectionTitle}>
              {section.title}
            </Text>
            <Text style={styles.count}>{pluralize(section.orders.length, "order")}</Text>
          </View>
          {section.orders.map((order) => (
            <OrderCard key={order.number} order={order} />
          ))}
        </View>
      ))}

      {sections.length === 0 && (
        <Text style={styles.empty}>You haven’t ordered anything yet.</Text>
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
    paddingHorizontal: 25,
    paddingBottom: 24,
  },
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
    fontSize: 20,
    color: colors.slate50,
  },
  count: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.slate400,
  },
  empty: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.slate300,
  },
});
