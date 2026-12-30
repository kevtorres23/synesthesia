import { router, useLocalSearchParams } from "expo-router";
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

import { Button } from "@/components/Button";
import { ScreenTopBar } from "@/components/ScreenTopBar";
import { SelectField } from "@/components/SelectField";
import { TextField } from "@/components/TextField";
import { colors, fonts } from "@/constants/theme";
import { useAddress } from "@/utils/address-store";
import { useHideTabBar } from "@/utils/tab-bar";
import { validateName, validatePhone, validateRequired } from "@/utils/validation";

type FormErrors = {
  name?: string;
  phone?: string;
  line1?: string;
  city?: string;
  region?: string;
  postalCode?: string;
};

// "Edit Address" (Figma frame 139:428), opened from Checkout.
export default function EditAddress() {
  const insets = useSafeAreaInsets();
  const address = useAddress((state) => state.address);
  const saveAddress = useAddress((state) => state.saveAddress);

  const nameRef = useRef<TextInputInstance>(null);
  const phoneRef = useRef<TextInputInstance>(null);
  const line1Ref = useRef<TextInputInstance>(null);
  const line2Ref = useRef<TextInputInstance>(null);
  const cityRef = useRef<TextInputInstance>(null);
  const regionRef = useRef<TextInputInstance>(null);
  const postalCodeRef = useRef<TextInputInstance>(null);

  // A draft: the saved address only changes when the form is submitted.
  const [name, setName] = useState(address.name);
  const [phone, setPhone] = useState(address.phone);
  const [line1, setLine1] = useState(address.line1);
  const [line2, setLine2] = useState(address.line2 ?? "");
  const [city, setCity] = useState(address.city);
  const [region, setRegion] = useState(address.region);
  const [postalCode, setPostalCode] = useState(address.postalCode);
  const [errors, setErrors] = useState<FormErrors>({});

  // The country sheet sends the choice back as a URL param. Until one is
  // picked there's no param, so show the saved country.
  const params = useLocalSearchParams<{ country?: string }>();
  const country = params.country ?? address.country;

  // The Figma frame has no tab bar.
  useHideTabBar();

  function clearError(field: keyof FormErrors) {
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  function onSave() {
    const newErrors: FormErrors = {
      name: validateName(name),
      phone: validatePhone(phone),
      line1: validateRequired(line1, "Enter your street address"),
      city: validateRequired(city, "Enter your city"),
      region: validateRequired(region, "Enter your state"),
      postalCode: validateRequired(postalCode, "Enter your ZIP code"),
    };
    setErrors(newErrors);

    // The form is taller than the screen, so an error near the top could go
    // unnoticed from the Save button. Focusing the first one brings it into view.
    const fields = [
      { error: newErrors.name, ref: nameRef },
      { error: newErrors.phone, ref: phoneRef },
      { error: newErrors.line1, ref: line1Ref },
      { error: newErrors.city, ref: cityRef },
      { error: newErrors.region, ref: regionRef },
      { error: newErrors.postalCode, ref: postalCodeRef },
    ];
    const firstInvalid = fields.find((field) => field.error);
    if (firstInvalid) {
      firstInvalid.ref.current?.focus();
      return;
    }

    saveAddress({
      name: name.trim(),
      phone: phone.trim(),
      line1: line1.trim(),
      // An empty optional field is saved as "no value", not as "".
      line2: line2.trim() || undefined,
      city: city.trim(),
      region: region.trim(),
      postalCode: postalCode.trim(),
      country,
    });
    router.back();
  }

  return (
    // Keeps the inputs above the keyboard: see the comment in log-in.tsx.
    <KeyboardAvoidingView behavior="padding" style={styles.screen}>
      <StatusBar style="light" />

      <ScrollView
        // We add the safe-area insets ourselves: see the comment in checkout.tsx.
        contentInsetAdjustmentBehavior="never"
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 24 },
        ]}
        // Without this, the first tap on a button only closes the keyboard.
        keyboardShouldPersistTaps="handled"
      >
        <ScreenTopBar title="Edit address" />

        <View style={styles.section}>
          <Text accessibilityRole="header" style={styles.sectionTitle}>
            Contact
          </Text>
          <TextField
            ref={nameRef}
            label="Full name"
            value={name}
            onChangeText={(text) => {
              setName(text);
              clearError("name");
            }}
            error={errors.name}
            autoComplete="name"
            autoCapitalize="words"
            autoCorrect={false}
            returnKeyType="next"
            submitBehavior="submit"
            onSubmitEditing={() => phoneRef.current?.focus()}
          />
          <TextField
            ref={phoneRef}
            label="Phone number"
            value={phone}
            onChangeText={(text) => {
              setPhone(text);
              clearError("phone");
            }}
            error={errors.phone}
            keyboardType="phone-pad"
            autoComplete="tel"
            returnKeyType="next"
            submitBehavior="submit"
            onSubmitEditing={() => line1Ref.current?.focus()}
          />
        </View>

        <View style={styles.section}>
          <Text accessibilityRole="header" style={styles.sectionTitle}>
            Address
          </Text>
          <TextField
            ref={line1Ref}
            label="Street address"
            value={line1}
            onChangeText={(text) => {
              setLine1(text);
              clearError("line1");
            }}
            error={errors.line1}
            autoComplete="address-line1"
            autoCapitalize="words"
            autoCorrect={false}
            returnKeyType="next"
            submitBehavior="submit"
            onSubmitEditing={() => line2Ref.current?.focus()}
          />
          <TextField
            ref={line2Ref}
            label="Apt, suite or floor (optional)"
            value={line2}
            onChangeText={setLine2}
            autoComplete="address-line2"
            autoCapitalize="words"
            autoCorrect={false}
            returnKeyType="next"
            submitBehavior="submit"
            onSubmitEditing={() => cityRef.current?.focus()}
          />
          <TextField
            ref={cityRef}
            label="City"
            value={city}
            onChangeText={(text) => {
              setCity(text);
              clearError("city");
            }}
            error={errors.city}
            autoComplete="postal-address-locality"
            autoCapitalize="words"
            autoCorrect={false}
            returnKeyType="next"
            submitBehavior="submit"
            onSubmitEditing={() => regionRef.current?.focus()}
          />
          <View style={styles.row}>
            <View style={styles.rowField}>
              <TextField
                ref={regionRef}
                label="State"
                value={region}
                onChangeText={(text) => {
                  setRegion(text);
                  clearError("region");
                }}
                error={errors.region}
                autoComplete="postal-address-region"
                autoCapitalize="words"
                autoCorrect={false}
                returnKeyType="next"
                submitBehavior="submit"
                onSubmitEditing={() => postalCodeRef.current?.focus()}
              />
            </View>
            <View style={styles.rowField}>
              <TextField
                ref={postalCodeRef}
                label="ZIP code"
                value={postalCode}
                onChangeText={(text) => {
                  setPostalCode(text);
                  clearError("postalCode");
                }}
                error={errors.postalCode}
                // Not a number pad: some countries use letters, like Canada's "K1A 0B1".
                autoComplete="postal-code"
                autoCapitalize="characters"
                autoCorrect={false}
                returnKeyType="done"
              />
            </View>
          </View>
          <SelectField
            label="Country"
            value={country}
            onPress={() => router.push({ pathname: "/cart/country", params: { selected: country } })}
          />
        </View>

        <Button label="Save address" style={styles.save} onPress={onSave} />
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
    gap: 28,
    paddingHorizontal: 25,
  },
  section: {
    gap: 16,
  },
  sectionTitle: {
    fontFamily: fonts.medium,
    fontSize: 18,
    color: colors.slate50,
  },
  row: {
    flexDirection: "row",
    gap: 12,
  },
  rowField: {
    flex: 1,
  },
  save: {
    paddingVertical: 16,
  },
});
