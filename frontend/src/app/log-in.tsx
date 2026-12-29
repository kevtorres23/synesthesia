import { Image } from "expo-image";
import { StatusBar } from "expo-status-bar";
import { useRef, useState } from "react";
import {
  KeyboardAvoidingView,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  type TextInputInstance,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { AuthSwitchLink } from "@/components/AuthSwitchLink";
import { AuthTopBar } from "@/components/AuthTopBar";
import { Button } from "@/components/Button";
import { TextField } from "@/components/TextField";
import { colors, fonts } from "@/constants/theme";
import { enterApp } from "@/utils/auth-navigation";
import { useToast } from "@/utils/toast-store";
import { validateEmail, validateRequiredPassword } from "@/utils/validation";

const SCREEN_PADDING = 25;

type FormErrors = { email?: string; password?: string };

export default function LogIn() {
  const insets = useSafeAreaInsets();
  const showToast = useToast((state) => state.showToast);
  const passwordRef = useRef<TextInputInstance>(null);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});

  function onSubmit() {
    const newErrors: FormErrors = {
      email: validateEmail(email),
      password: validateRequiredPassword(password),
    };
    setErrors(newErrors);
    if (newErrors.email || newErrors.password) return;

    // TODO: log in with Supabase auth, using email.trim(). Don't trim the password:
    // spaces can be part of it.
    enterApp();
  }

  // TODO: password reset through Supabase auth.
  function onForgotPassword() {
    showToast({ title: "Coming soon", message: "Password reset isn't available yet." });
  }

  return (
    // The keyboard doesn't resize the window (not even on Android, where Expo apps
    // are edge-to-edge), so this adds padding to keep the inputs above it.
    <KeyboardAvoidingView behavior="padding" style={styles.screen}>
      <StatusBar style="light" />

      <ScrollView
        contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 24 }]}
        // Without this, the first tap on a button only closes the keyboard.
        keyboardShouldPersistTaps="handled"
      >
        <View style={[styles.hero, { paddingTop: insets.top + 16 }]}>
          <Image
            source={require("@/assets/images/initial-hero.png")}
            style={StyleSheet.absoluteFill}
            contentFit="cover"
          />
          <View style={[StyleSheet.absoluteFill, styles.heroOverlay]} />
          <AuthTopBar />
        </View>

        <View style={styles.content}>
          <View style={styles.heading}>
            <Text accessibilityRole="header" style={styles.title}>
              Welcome back
            </Text>
            <Text style={styles.subtitle}>Log in to get back to your collection.</Text>
          </View>

          <View style={styles.form}>
            <TextField
              label="Email"
              icon={require("@/assets/images/mail.svg")}
              placeholder="you@email.com"
              value={email}
              onChangeText={(text) => {
                setEmail(text);
                setErrors((current) => ({ ...current, email: undefined }));
              }}
              error={errors.email}
              keyboardType="email-address"
              autoComplete="email"
              autoCapitalize="none"
              autoCorrect={false}
              returnKeyType="next"
              // Keep the keyboard open while the focus moves to the next field.
              submitBehavior="submit"
              onSubmitEditing={() => passwordRef.current?.focus()}
            />
            <TextField
              ref={passwordRef}
              label="Password"
              icon={require("@/assets/images/lock-field.svg")}
              placeholder="Your password"
              value={password}
              onChangeText={(text) => {
                setPassword(text);
                setErrors((current) => ({ ...current, password: undefined }));
              }}
              error={errors.password}
              secureTextEntry
              autoComplete="current-password"
              autoCapitalize="none"
              autoCorrect={false}
              returnKeyType="go"
              onSubmitEditing={onSubmit}
            />
            <Pressable
              accessibilityRole="button"
              onPress={onForgotPassword}
              hitSlop={10}
              style={({ pressed }) => [styles.forgotPassword, pressed && styles.pressed]}
            >
              <Text style={styles.forgotPasswordLabel}>Forgot password?</Text>
            </Pressable>
          </View>

          <Button label="Log in" style={styles.submit} onPress={onSubmit} />

          <AuthSwitchLink question="New to Synesthesia?" linkLabel="Sign up" href="/sign-up" />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.slate900,
  },
  scrollContent: {
    gap: 28,
  },
  pressed: {
    opacity: 0.7,
  },

  hero: {
    height: 265,
    paddingHorizontal: SCREEN_PADDING,
    borderBottomLeftRadius: 35,
    borderBottomRightRadius: 35,
    overflow: "hidden",
  },
  // Darkens the photo so the logo stands out.
  heroOverlay: {
    backgroundColor: colors.slate900,
    opacity: 0.35,
  },

  content: {
    gap: 22,
    paddingHorizontal: SCREEN_PADDING,
  },
  heading: {
    gap: 6,
  },
  title: {
    fontFamily: fonts.semiBold,
    fontSize: 28,
    color: colors.slate50,
  },
  subtitle: {
    fontFamily: fonts.light,
    fontSize: 16,
    color: colors.slate300,
  },

  form: {
    gap: 14,
  },
  forgotPassword: {
    alignSelf: "flex-end",
  },
  forgotPasswordLabel: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.rose500,
  },
  submit: {
    paddingVertical: 16,
  },
});
