import { StyleSheet, Text, View } from "react-native";
import { useCart } from "@/utils/cart-store";
import { colors, fonts } from "@/constants/theme";

// Placeholder so the Initial screen's button has somewhere to go.
// Replace with the real Home design (Figma frame "Home").
export default function Cart() {
  const cartList = useCart((cartState) => cartState.albumList);

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Cart (coming soon)</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.slate900,
  },
  text: {
    fontFamily: fonts.semiBold,
    fontSize: 20,
    color: colors.white,
  },
});
