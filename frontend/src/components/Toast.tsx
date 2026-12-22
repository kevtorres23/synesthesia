import { Image } from "expo-image";
import { Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from "react-native";
import Animated, { FadeInUp, FadeOutUp } from "react-native-reanimated";

import { colors, fonts } from "@/constants/theme";

type ToastProps = {
  title: string;
  message?: string;
  actionLabel?: string;
  onAction?: () => void;
  style?: StyleProp<ViewStyle>;
};

// Success toast. There's no toast in Figma yet: it reuses the floating bar
// look from Album Details and the check from the "Order Confirmed" screen.
// Screens don't render this directly: call showToast from @/utils/toast-store,
// and <Toaster /> mounts it. The entering/exiting props
// are Reanimated layout animations that run on mount and unmount.
export function Toast({ title, message, actionLabel, onAction, style }: ToastProps) {
  return (
    <Animated.View
      entering={FadeInUp.duration(250)}
      exiting={FadeOutUp.duration(200)}
      style={[styles.toast, style]}
      // Screen readers announce the toast as soon as it appears.
      accessibilityLiveRegion="polite"
      accessibilityRole="alert"
    >
      <View style={styles.iconCircle}>
        <Image source={require("@/assets/images/check.svg")} style={styles.icon} />
      </View>

      <View style={styles.text}>
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
        {message ? (
          <Text style={styles.message} numberOfLines={1}>
            {message}
          </Text>
        ) : null}
      </View>

      {actionLabel && onAction ? (
        <Pressable
          accessibilityRole="button"
          onPress={onAction}
          hitSlop={8}
          style={({ pressed }) => pressed && styles.pressed}
        >
          <Text style={styles.action}>{actionLabel}</Text>
        </Pressable>
      ) : null}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  toast: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingLeft: 10,
    paddingRight: 20,
    paddingVertical: 10,
    borderRadius: 32,
    borderWidth: 1,
    borderColor: colors.slate700,
    backgroundColor: colors.slate800,
    boxShadow: "0px 12px 32px 0px #02061780",
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.rose500,
  },
  icon: {
    width: 20,
    height: 20,
  },
  text: {
    flex: 1,
    gap: 2,
  },
  title: {
    fontFamily: fonts.medium,
    fontSize: 15,
    color: colors.slate50,
  },
  message: {
    fontFamily: fonts.light,
    fontSize: 13,
    color: colors.slate400,
  },
  action: {
    fontFamily: fonts.semiBold,
    fontSize: 14,
    color: colors.rose500,
  },
  pressed: {
    opacity: 0.7,
  },
});
