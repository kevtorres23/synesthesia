import { Stack } from "expo-router";

// Same setup as the home tab: a Stack inside the tab gives the screen the same
// safe-area handling as Home, and lets us push Checkout on top of Cart later.
export default function CartLayout() {
  return (
    <Stack>
      {/* The Cart screen draws its own top bar (back button, title, clear cart), as in Figma. */}
      <Stack.Screen name="index" options={{ headerShown: false, headerTitle: "Cart" }} />
      <Stack.Screen name="checkout" options={{ headerShown: false, headerTitle: "Checkout" }} />
    </Stack>
  );
}
