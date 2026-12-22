import { colors } from "@/constants/theme";
import { TabBarContext } from "@/utils/tab-bar";
import { NativeTabs } from "expo-router/native-tabs";
import { useState } from "react";

export default function TabLayout() {
  // Screens like Checkout hide the tab bar through useHideTabBar().
  const [isTabBarHidden, setIsTabBarHidden] = useState(false);

  return (
    <TabBarContext value={{ setIsTabBarHidden }}>
    <NativeTabs hidden={isTabBarHidden} tintColor={colors.rose500} indicatorColor="rgba(244, 63, 94, 0.2)" rippleColor="#F43F5E">
      <NativeTabs.Trigger name="home">
        <NativeTabs.Trigger.Label>Inicio</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf={{default: "house", selected: "house.fill"}} md="home" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="cart">
        <NativeTabs.Trigger.Label>Carrito</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf={{default: "cart", selected: "cart.fill"}} md="box" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="wished">
        <NativeTabs.Trigger.Label>Deseados</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf={{default: "heart", selected: "heart.fill"}} md="box" />
      </NativeTabs.Trigger>
    </NativeTabs>
    </TabBarContext>
  );
}
