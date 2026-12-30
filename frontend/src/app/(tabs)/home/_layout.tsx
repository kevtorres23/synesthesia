import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{headerShown: false, headerTitle: "Home"}} />
      {/* The Profile screen draws its own top bar (title + back button), as in Figma. */}
      <Stack.Screen name="profile" options={{headerShown: false, headerTitle: "Profile"}}/>
      <Stack.Screen name="collection" options={{ headerShown: false, headerTitle: "My collection" }} />
      <Stack.Screen name="orders" options={{ headerShown: false, headerTitle: "My orders" }} />
      <Stack.Screen name="favorite-genres" options={{ headerShown: false, headerTitle: "Favorite genres" }} />
    </Stack>
  );
}
