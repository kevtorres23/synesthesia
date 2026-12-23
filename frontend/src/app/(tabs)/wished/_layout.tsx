import { Stack } from "expo-router";

// Same setup as the home and cart tabs: a Stack inside the tab gives the screen
// the same safe-area handling as Home, so its top/bottom padding matches.
export default function WishedLayout() {
  return (
    <Stack>
      {/* The Wishlist screen draws its own top bar (back button, title, sort), as in Figma. */}
      <Stack.Screen name="index" options={{ headerShown: false, headerTitle: "Wishlist" }} />
    </Stack>
  );
}
