import { Stack } from "expo-router";
import type { ComponentProps } from "react";
import { colors } from "@/constants/theme";

// A native bottom sheet, as tall as its content. Each sheet draws its own
// grabber handle, as in Figma.
const sheetOptions: ComponentProps<typeof Stack.Screen>["options"] = {
  headerShown: false,
  presentation: "formSheet",
  sheetAllowedDetents: "fitToContents",
  sheetGrabberVisible: false,
  sheetCornerRadius: 28,
  contentStyle: { backgroundColor: colors.slate800 },
};

// Same setup as the home tab: a Stack inside the tab gives the screen the same
// safe-area handling as Home, and lets us push Checkout on top of Cart later.
export default function CartLayout() {
  return (
    <Stack>
      {/* The Cart screen draws its own top bar (back button, title, clear cart), as in Figma. */}
      <Stack.Screen name="index" options={{ headerShown: false, headerTitle: "Cart" }} />
      <Stack.Screen name="checkout" options={{ headerShown: false, headerTitle: "Checkout" }} />
      <Stack.Screen name="payment-method" options={{ ...sheetOptions, headerTitle: "Payment method" }} />
      <Stack.Screen name="edit-address" options={{ headerShown: false, headerTitle: "Edit address" }} />
      <Stack.Screen name="country" options={{ ...sheetOptions, headerTitle: "Country" }} />
    </Stack>
  );
}
