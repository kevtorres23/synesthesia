import {
  Geologica_300Light,
  Geologica_400Regular,
  Geologica_500Medium,
  Geologica_600SemiBold,
  useFonts,
} from "@expo-google-fonts/geologica";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import { Toaster } from "@/components/Toaster";

// Keep the native splash screen up until our fonts are ready,
// so the user never sees text flash in the system font.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    Geologica_300Light,
    Geologica_400Regular,
    Geologica_500Medium,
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
    <View style={styles.root}>
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false, headerTitle: "Inicio" }} />
        {/* The auth screens draw their own top bar, as in Figma. */}
        <Stack.Screen name="log-in" options={{ headerShown: false }} />
        <Stack.Screen name="sign-up" options={{ headerShown: false }} />
        {/* Hide the header from the tab pages*/}
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        {/* Album Details covers the tab bar and draws its own top bar, as in Figma. */}
        <Stack.Screen name="album/[id]" options={{ headerShown: false }} />
        {/* Same for the Payment successful screen. */}
        <Stack.Screen name="order-success" options={{ headerShown: false }} />
      </Stack>
      {/* After the navigator, so the global toast is drawn above every screen. */}
      <Toaster />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});
