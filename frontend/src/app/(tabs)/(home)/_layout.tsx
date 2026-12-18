import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{headerShown: false, headerTitle: "Home"}} />
      <Stack.Screen name="profile" options={{headerShown: true, headerTitleStyle: {color: "#fff"}, headerTitle: "Profile"}}/>
    </Stack>
  );
}
