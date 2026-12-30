import { Image, type ImageProps } from "expo-image";
import { type Ref, useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, type TextInputInstance, type TextInputProps, View } from "react-native";

import { colors, fonts } from "@/constants/theme";

type TextFieldProps = Omit<TextInputProps, "style"> & {
  label: string;
  icon?: ImageProps["source"];
  /** Hint below the input. Hidden while there is an error. */
  helper?: string;
  /** Validation message. Also turns the border rose. */
  error?: string;
  /** Gives the parent access to the input, e.g. to focus it. */
  ref?: Ref<TextInputInstance>;
};

// Labelled input from the Figma "Text Field" component.
// Pass `secureTextEntry` for passwords: it also adds the show/hide button.
export function TextField({
  label,
  icon,
  helper,
  error,
  secureTextEntry = false,
  onFocus,
  onBlur,
  ...inputProps
}: TextFieldProps) {
  const [isFocused, setIsFocused] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>

      <View style={[styles.field, !!error && styles.fieldError, isFocused && styles.fieldFocused]}>
        {icon && <Image source={icon} style={styles.icon} />}
        <TextInput
          accessibilityLabel={label}
          // Reads the hint or error along with the field.
          accessibilityHint={error ?? helper}
          placeholderTextColor={colors.slate400}
          selectionColor={colors.rose500}
          secureTextEntry={secureTextEntry && !isRevealed}
          {...inputProps}
          onFocus={(event) => {
            setIsFocused(true);
            onFocus?.(event);
          }}
          onBlur={(event) => {
            setIsFocused(false);
            onBlur?.(event);
          }}
          // The placeholder uses the input's font, and Figma draws it lighter than typed text.
          style={[styles.input, !inputProps.value && styles.inputEmpty]}
        />
        {secureTextEntry && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={isRevealed ? "Hide password" : "Show password"}
            onPress={() => setIsRevealed((revealed) => !revealed)}
            hitSlop={12}
            style={({ pressed }) => pressed && styles.pressed}
          >
            <Image
              source={
                isRevealed
                  ? require("@/assets/images/eye.svg")
                  : require("@/assets/images/eye-off.svg")
              }
              style={styles.icon}
            />
          </Pressable>
        )}
      </View>

      {error ? (
        // "alert" + live region: screen readers announce the error when it appears.
        <Text accessibilityRole="alert" accessibilityLiveRegion="polite" style={styles.error}>
          {error}
        </Text>
      ) : (
        helper && <Text style={styles.helper}>{helper}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignSelf: "stretch",
    gap: 8,
  },
  label: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.slate300,
  },
  field: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    height: 54,
    paddingHorizontal: 20,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.slate700,
    backgroundColor: colors.slate800,
  },
  fieldError: {
    borderColor: colors.rose500,
  },
  fieldFocused: {
    borderWidth: 2,
    borderColor: colors.rose500,
    // Makes up for the thicker border, so the text doesn't move on focus.
    paddingHorizontal: 19,
  },
  icon: {
    width: 20,
    height: 20,
  },
  input: {
    flex: 1,
    // Fill the pill's height, so tapping anywhere in it focuses the input.
    alignSelf: "stretch",
    // Remove the default vertical padding Android adds to TextInput.
    padding: 0,
    fontFamily: fonts.regular,
    fontSize: 16,
    color: colors.slate50,
    // Web only: the field's border already shows focus.
    outlineStyle: "solid",
    outlineWidth: 0,
  },
  inputEmpty: {
    fontFamily: fonts.light,
  },
  helper: {
    fontFamily: fonts.light,
    fontSize: 13,
    color: colors.slate400,
  },
  error: {
    fontFamily: fonts.light,
    fontSize: 13,
    color: colors.rose500,
  },
  pressed: {
    opacity: 0.7,
  },
});
