import { Image } from "expo-image";
import { StyleSheet, TextInput, TextInputProps, View } from "react-native";

import { colors, fonts } from "@/constants/theme";

// Rounded search field from the Figma "search-bar" frame on Home.
export function SearchBar(props: TextInputProps) {
  return (
    <View style={styles.container}>
      <Image
        source={require("@/assets/images/magnifying-glass.svg")}
        style={styles.icon}
      />
      <TextInput
        style={styles.input}
        placeholderTextColor={colors.slate200}
        selectionColor={colors.rose500}
        returnKeyType="search"
        autoCorrect={false}
        {...props}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.slate700,
    backgroundColor: colors.slate800,
  },
  icon: {
    width: 24,
    height: 24,
  },
  input: {
    flex: 1,
    // Remove the default vertical padding Android adds to TextInput.
    padding: 0,
    fontFamily: fonts.light,
    fontSize: 16,
    color: colors.white,
  },
});
