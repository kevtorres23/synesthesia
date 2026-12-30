import { Link } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useMemo, useState } from "react";
import { Platform, ScrollView, StyleSheet, Text, useWindowDimensions, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { CollectionItem } from "@/components/CollectionItem";
import { FilterTag } from "@/components/FilterTag";
import { ScreenTopBar } from "@/components/ScreenTopBar";
import { colors, fonts } from "@/constants/theme";
import { type Album, type Format, formats } from "@/data/albums";
import { collection } from "@/data/collection";
import { pluralize } from "@/utils/cart-summary";
import { useToast } from "@/utils/toast-store";

const SCREEN_PADDING = 25;
const GRID_COLUMN_GAP = 20;

type Filter = "All" | Format;
const filters: Filter[] = ["All", ...formats];

// Tapping the sort button moves to the next option, like on Wishlist.
const sortOptions = [
  { label: "Recently added", compare: null },
  { label: "Title: A to Z", compare: (a: Album, b: Album) => a.title.localeCompare(b.title) },
  { label: "Artist: A to Z", compare: (a: Album, b: Album) => a.artist.localeCompare(b.artist) },
] as const;

// "My Collection" (Figma frame 139:536), opened from Profile.
export default function Collection() {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const showToast = useToast((state) => state.showToast);

  const [filter, setFilter] = useState<Filter>("All");
  const [sortIndex, setSortIndex] = useState(0);

  const visibleItems = useMemo(() => {
    // filter returns a new array, so sorting it leaves `collection` untouched.
    const filtered = collection.filter((item) => filter === "All" || item.format === filter);
    const { compare } = sortOptions[sortIndex];
    return compare ? filtered.sort((a, b) => compare(a.album, b.album)) : filtered;
  }, [filter, sortIndex]);

  const itemWidth = (width - SCREEN_PADDING * 2 - GRID_COLUMN_GAP) / 2;

  function onSort() {
    const nextIndex = (sortIndex + 1) % sortOptions.length;
    setSortIndex(nextIndex);
    showToast({ title: "Sorted", message: sortOptions[nextIndex].label });
  }

  return (
    // Same top inset handling as Home: see the comment in home/index.tsx.
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[
        styles.content,
        { paddingTop: (Platform.OS === "android" ? insets.top : 0) + 16 },
      ]}
    >
      <StatusBar style="light" />

      <ScreenTopBar
        title="My collection"
        action={{
          icon: require("@/assets/images/arrow-up-down.svg"),
          accessibilityLabel: `Sort, currently ${sortOptions[sortIndex].label}`,
          onPress: onSort,
        }}
      />

      {/* Negative margin lets the tags scroll all the way to the screen edges */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterScroll}
        contentContainerStyle={styles.filters}
      >
        {filters.map((f) => (
          <FilterTag key={f} label={f} selected={filter === f} onPress={() => setFilter(f)} />
        ))}
      </ScrollView>

      <View style={styles.albums}>
        <View style={styles.albumsHeader}>
          <Text accessibilityRole="header" style={styles.sectionTitle}>
            Albums
          </Text>
          <Text style={styles.count}>{pluralize(visibleItems.length, "album")}</Text>
        </View>

        {visibleItems.length > 0 ? (
          <View style={styles.grid}>
            {visibleItems.map(({ album, format }) => (
              <Link
                // The same album can be owned in two formats, so the id isn't enough.
                key={`${album.id}-${format}`}
                href={{ pathname: "/album/[id]", params: { id: album.id } }}
                asChild
              >
                <CollectionItem album={album} format={format} style={{ width: itemWidth }} />
              </Link>
            ))}
          </View>
        ) : (
          <Text style={styles.noMatches}>No albums match this filter.</Text>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.slate900,
  },
  content: {
    gap: 28,
    paddingHorizontal: SCREEN_PADDING,
    paddingBottom: 24,
  },

  // Filter tags.
  filterScroll: {
    marginHorizontal: -SCREEN_PADDING,
  },
  filters: {
    gap: 8,
    paddingHorizontal: SCREEN_PADDING,
  },

  // Albums grid.
  albums: {
    gap: 16,
  },
  albumsHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  sectionTitle: {
    fontFamily: fonts.medium,
    fontSize: 20,
    color: colors.slate50,
  },
  count: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.slate400,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    columnGap: GRID_COLUMN_GAP,
    rowGap: 25,
  },
  noMatches: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.slate300,
  },
});
