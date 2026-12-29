import { type Href, Link } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { colors, fonts } from "@/constants/theme";

type AuthSwitchLinkProps = {
  question: string;
  linkLabel: string;
  href: Href;
};

// "New to Synesthesia? Sign up" row at the bottom of Log In and Sign Up.
export function AuthSwitchLink({ question, linkLabel, href }: AuthSwitchLinkProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.question}>{question}</Text>
      {/* `replace` so going back and forth doesn't pile up screens in the history */}
      <Link href={href} replace asChild>
        <Pressable accessibilityRole="link" hitSlop={12}>
          {({ pressed }) => (
            <Text style={[styles.link, pressed && styles.pressed]}>{linkLabel}</Text>
          )}
        </Pressable>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignSelf: "stretch",
    flexDirection: "row",
    // Wraps instead of overflowing when the user's text size is large.
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 6,
  },
  question: {
    fontFamily: fonts.light,
    fontSize: 14,
    color: colors.slate300,
  },
  link: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.rose500,
  },
  pressed: {
    opacity: 0.7,
  },
});
