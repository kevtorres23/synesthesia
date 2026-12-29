import { router } from "expo-router";

// Opens Home after logging in or signing up, and clears the auth screens from
// the history so the back gesture can't return to a completed form.
export function enterApp() {
  if (router.canDismiss()) router.dismissAll();
  router.replace("/home");
}
