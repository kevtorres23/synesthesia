import { Image } from "expo-image";
import { Pressable, PressableProps, StyleSheet, Text, View } from "react-native";

import { colors, fonts } from "@/constants/theme";
import type { Album } from "@/data/albums";

type AlbumCardProps = Omit<PressableProps, "children"> & {
  album: Album;
};

// Square cover + title + "artist, year", from the Figma "AlbumCard" component.
export function AlbumCard({ album, style, ...pressableProps }: AlbumCardProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${album.title} by ${album.artist}, ${album.year}`}
      style={(state) => [
        styles.container,
        state.pressed && styles.pressed,
        typeof style === "function" ? style(state) : style,
      ]}
      {...pressableProps}
    >
      <Image source={album.cover} style={styles.cover} contentFit="cover" transition={150} />
      <View style={styles.details}>
        <Text style={styles.title} numberOfLines={1}>
          {album.title}
        </Text>
        <Text style={styles.subtitle} numberOfLines={1}>
          {album.artist}, {album.year}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 10,
  },
  pressed: {
    opacity: 0.8,
  },
  cover: {
    width: "100%",
    aspectRatio: 1,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: colors.slate800,
  },
  details: {
    gap: 7,
  },
  title: {
    fontFamily: fonts.medium,
    fontSize: 16,
    lineHeight: 20,
    color: colors.white,
  },
  subtitle: {
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 20,
    color: colors.slate300,
  },
});
