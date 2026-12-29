import { StatusBar } from "expo-status-bar";
import { useRef, useState } from "react";
import {
  KeyboardAvoidingView,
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
import {
  MIN_PASSWORD_LENGTH,
  validateEmail,
  validateName,
  validateNewPassword,
} from "@/utils/validation";

type FormErrors = { name?: string; email?: string; password?: string };

export default function SignUp() {
  const insets = useSafeAreaInsets();
  const emailRef = useRef<TextInputInstance>(null);
  const passwordRef = useRef<TextInputInstance>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});

  function onSubmit() {
    const newErrors: FormErrors = {
      name: validateName(name),
      email: validateEmail(email),
      password: validateNewPassword(password),
    };
    setErrors(newErrors);
    if (newErrors.name || newErrors.email || newErrors.password) return;

    // TODO: create the account with Supabase auth, using name.trim() and
    // email.trim(). Don't trim the password: spaces can be part of it.
    enterApp();
  }

  return (
    // Keeps the inputs above the keyboard: see the comment in log-in.tsx.
    <KeyboardAvoidingView behavior="padding" style={styles.screen}>
      <StatusBar style="light" />

      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 24 },
        ]}
        // Without this, the first tap on a button only closes the keyboard.
        keyboardShouldPersistTaps="handled"
      >
        <AuthTopBar />

        <View style={styles.heading}>
          <Text accessibilityRole="header" style={styles.title}>
            Create your account
          </Text>
          <Text style={styles.subtitle}>Start collecting your hidden gems.</Text>
        </View>

        <View style={styles.form}>
          <TextField
            label="Name"
            icon={require("@/assets/images/user.svg")}
            placeholder="Your name"
            value={name}
            onChangeText={(text) => {
              setName(text);
              setErrors((current) => ({ ...current, name: undefined }));
            }}
            error={errors.name}
            autoComplete="name"
            autoCapitalize="words"
            autoCorrect={false}
            returnKeyType="next"
            // Keep the keyboard open while the focus moves to the next field.
            submitBehavior="submit"
            onSubmitEditing={() => emailRef.current?.focus()}
          />
          <TextField
            ref={emailRef}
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
            submitBehavior="submit"
            onSubmitEditing={() => passwordRef.current?.focus()}
          />
          <TextField
            ref={passwordRef}
            label="Password"
            icon={require("@/assets/images/lock-field.svg")}
            placeholder="Create a password"
            helper={`At least ${MIN_PASSWORD_LENGTH} characters`}
            value={password}
            onChangeText={(text) => {
              setPassword(text);
              setErrors((current) => ({ ...current, password: undefined }));
            }}
            error={errors.password}
            secureTextEntry
            // "new-password" makes password managers suggest a strong one.
            autoComplete="new-password"
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="go"
            onSubmitEditing={onSubmit}
          />
        </View>

        <Button label="Sign up" style={styles.submit} onPress={onSubmit} />

        <AuthSwitchLink question="Already have an account?" linkLabel="Log in" href="/log-in" />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.slate900,
  },
  content: {
    gap: 30,
    paddingHorizontal: 25,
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
    gap: 18,
  },
  submit: {
    paddingVertical: 16,
  },
});
