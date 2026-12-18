import { NativeTabs } from "expo-router/native-tabs";

export default function TabLayout() {
  return (
    <NativeTabs tintColor="#F43F5E" indicatorColor="rgb(244, 63, 94, 0.2)" rippleColor="#F43F5E">
      <NativeTabs.Trigger name="(home)">
        <NativeTabs.Trigger.Label>Inicio</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf={{default: "house", selected: "house.fill"}} md="home" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="cart">
        <NativeTabs.Trigger.Label>Carrito</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf={{default: "cart", selected: "cart.fill"}} md="box" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="wished">
        <NativeTabs.Trigger.Label>Carrito</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf={{default: "heart", selected: "heart.fill"}} md="box" />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
