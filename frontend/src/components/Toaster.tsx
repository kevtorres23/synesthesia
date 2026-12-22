import { StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Toast } from "@/components/Toast";
import { useToast } from "@/utils/toast-store";

const SIDE_MARGIN = 16;

// Renders the global toast from useToast on top of every screen.
// Mounted once, after the navigator in src/app/_layout.tsx.
export function Toaster() {
  const insets = useSafeAreaInsets();
  const toast = useToast((state) => state.toast);
  const hideToast = useToast((state) => state.hideToast);

  // "box-none": this layer covers the whole screen, but only the toast itself
  // catches touches; taps anywhere else go through to the screen below.
  return (
    <View pointerEvents="box-none" style={StyleSheet.absoluteFill}>
      {toast && (
        <Toast
          key={toast.id}
          title={toast.title}
          message={toast.message}
          actionLabel={toast.actionLabel}
          onAction={
            toast.onAction &&
            (() => {
              hideToast();
              toast.onAction?.();
            })
          }
          style={[styles.toast, { top: insets.top + 8 }]}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  toast: {
    position: "absolute",
    left: SIDE_MARGIN,
    right: SIDE_MARGIN,
  },
});
