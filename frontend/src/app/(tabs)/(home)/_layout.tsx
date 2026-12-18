import {
  Geologica_400Regular,
  Geologica_600SemiBold,
  useFonts,
} from "@expo-google-fonts/geologica";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";

// Keep the native splash screen up until our fonts are ready,
// so the user never sees text flash in the system font.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    Geologica_400Regular,
    Geologica_600SemiBold,
  });

  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <Stack>
      <Stack.Screen name="index" options={{headerShown: false, headerTitle: "Home"}} />
      <Stack.Screen name="profile" options={{headerShown: true, headerTitleStyle: {color: "#fff"}, headerTitle: "Profile"}}/>
    </Stack>
  );
}
