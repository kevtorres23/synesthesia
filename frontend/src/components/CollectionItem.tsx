import type { PressableProps, StyleProp, ViewStyle } from "react-native";
import { StyleSheet, Text, View } from "react-native";

import { AlbumCard } from "@/components/AlbumCard";
import { colors, fonts } from "@/constants/theme";
import type { Album, Format } from "@/data/albums";

type CollectionItemProps = Omit<PressableProps, "children" | "style"> & {
  album: Album;
  format: Format;
  style?: StyleProp<ViewStyle>;
};

// An owned album: <AlbumCard> with the format on its cover, from the Figma
// "Collection Item" component.
export function CollectionItem({ album, format, style, ...pressableProps }: CollectionItemProps) {
  return (
    <View style={style}>
      <AlbumCard
        album={album}
        accessibilityLabel={`${album.title} by ${album.artist}, ${album.year}, ${format}`}
        {...pressableProps}
      />
      {/* Drawn over the card, so let taps go through to it. */}
      <View style={styles.badge}>
        <Text style={styles.badgeLabel}>{format}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    position: "absolute",
    top: 8,
    left: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: "rgba(15, 23, 42, 0.8)", // slate900 at 80%
    pointerEvents: "none",
  },
  badgeLabel: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.slate50,
  },
});
