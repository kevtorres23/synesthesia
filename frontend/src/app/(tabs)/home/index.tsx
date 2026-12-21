import { Image } from "expo-image";
import { Link } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useMemo, useState } from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { AlbumCard } from "@/components/AlbumCard";
import { FilterTag } from "@/components/FilterTag";
import { SearchBar } from "@/components/SearchBar";
import { colors, fonts } from "@/constants/theme";
import { albums, genres, type Genre } from "@/data/albums";

const SCREEN_PADDING = 25;
const GRID_COLUMN_GAP = 20;

export default function Home() {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();

  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState<Genre | null>(null); // null = "All"

  const visibleAlbums = useMemo(() => {
    const search = query.trim().toLowerCase();
    return albums.filter(
      (album) =>
        (genre === null || album.genre === genre) &&
        (search === "" ||
          album.title.toLowerCase().includes(search) ||
          album.artist.toLowerCase().includes(search)),
    );
  }, [query, genre]);

  const cardWidth = (width - SCREEN_PADDING * 2 - GRID_COLUMN_GAP) / 2;

  return (
    // Native Tabs adjusts the insets of the first ScrollView in a tab screen:
    // on iOS it adds the top safe area and the space for the tab bar, on Android
    // it only adds the bottom one. So we only add the top inset ourselves on Android.
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[
        styles.content,
        {
          paddingTop: (Platform.OS === "android" ? insets.top : 0) + 16,
        },
      ]}
      keyboardDismissMode="on-drag"
      keyboardShouldPersistTaps="handled"
    >
      <StatusBar style="light" />

      <View style={styles.header}>
        <View style={styles.greeting}>
          {/* TODO: use the signed-in user's name once Supabase auth is set up */}
          <Text style={styles.title}>Hi, Sandra!</Text>
          <Text style={styles.subtitle}>What do you want to hear?</Text>
        </View>

        <Link href="/home/profile" asChild>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Open profile"
          >
            <Image
              source={require("@/assets/images/profile-avatar.png")}
              style={styles.avatar}
            />
          </Pressable>
        </Link>
      </View>

      <View style={styles.tools}>
        <SearchBar
          placeholder="Search albums..."
          value={query}
          onChangeText={setQuery}
        />

        {/* Negative margin lets the tags scroll all the way to the screen edges */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filterScroll}
          contentContainerStyle={styles.filters}
        >
          <FilterTag
            label="All"
            selected={genre === null}
            onPress={() => setGenre(null)}
          />
          {genres.map((g) => (
            <FilterTag
              key={g}
              label={g}
              selected={genre === g}
              onPress={() => setGenre(g)}
            />
          ))}
        </ScrollView>
      </View>

      <View style={styles.catalog}>
        <Text style={styles.sectionTitle}>Full catalog</Text>

        {visibleAlbums.length > 0 ? (
          <View style={styles.grid}>
            {visibleAlbums.map((album) => (
              // TODO(Kevin): open the Album Details screen (src/app/album/[id].tsx).
              // Hint: wrap the card in <Link href={{ pathname: "/album/[id]", params: { id: album.id } }} asChild>,
              // like the avatar → profile Link above. Move the `key` to the Link.
              <AlbumCard
                key={album.id}
                album={album}
                style={{ width: cardWidth }}
              />
            ))}
          </View>
        ) : (
          <Text style={styles.empty}>No albums match your search.</Text>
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
    gap: 35,
    paddingHorizontal: SCREEN_PADDING,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  greeting: {
    flexShrink: 1,
    gap: 7,
  },
  title: {
    fontFamily: fonts.semiBold,
    fontSize: 28,
    color: colors.white,
  },
  subtitle: {
    fontFamily: fonts.light,
    fontSize: 16,
    color: colors.slate200,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  tools: {
    gap: 25,
  },
  filterScroll: {
    marginHorizontal: -SCREEN_PADDING,
  },
  filters: {
    gap: 15,
    paddingHorizontal: SCREEN_PADDING,
  },
  catalog: {
    gap: 25,
  },
  sectionTitle: {
    fontFamily: fonts.medium,
    fontSize: 20,
    lineHeight: 20,
    color: colors.white,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    columnGap: GRID_COLUMN_GAP,
    rowGap: 25,
  },
  empty: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.slate300,
  },
});
