import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import { Platform, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Button } from "@/components/Button";
import { FilterTag } from "@/components/FilterTag";
import { ScreenTopBar } from "@/components/ScreenTopBar";
import { colors, fonts } from "@/constants/theme";
import {
  favoriteGenreOptions,
  type FavoriteGenre,
} from "@/data/favorite-genres";
import { pluralize } from "@/utils/cart-summary";
import { useFavoriteGenres } from "@/utils/favorite-genres-store";
import { useHideTabBar } from "@/utils/tab-bar";
import { supabase } from "@/utils/supabase/supabase-client";
import type { Tables } from "@/utils/database.types";

const SCREEN_PADDING = 25;
const SAVE_BAR_HEIGHT = 80;
const SAVE_BAR_MARGIN = 16;

type Genre = Pick<Tables<"genre">, "id" | "name">;

export default function FavoriteGenres() {
  const insets = useSafeAreaInsets();
  const savedGenres = useFavoriteGenres((state) => state.genres);
  const saveGenres = useFavoriteGenres((state) => state.saveGenres);
  // A draft copy: the store only changes on Save, so going back discards it.
  const [selected, setSelected] = useState(savedGenres);
  const [genres, setGenres] = useState<Genre[]>([]);

  useEffect(() => {
    async function loadAllGenres() {
      const { data, error } = await supabase
        .from("genre")
        .select("id, name")
        .order("name");

      if (error) {
        console.error("Could not load the genres:", error.message);
        return;
      }

      setGenres(data);
    }

    /* TODO: Fetch the logged user's favorite genres and save it in a savedGenres variable.*/

    loadAllGenres();
  }, []);

  // The Figma frame has no tab bar, and hiding it keeps the save bar clear.
  useHideTabBar();

  function toggleGenre(genre: FavoriteGenre) {
    setSelected((current) =>
      current.includes(genre)
        ? current.filter((item) => item !== genre)
        : [...current, genre],
    );
  }

  function onSave() {
    saveGenres(selected);
    router.back();
  }

  // Android already pads the bottom safe area for tab screens; iOS doesn't.
  const saveBarBottom =
    (Platform.OS === "ios" ? insets.bottom : 0) + SAVE_BAR_MARGIN;

  return (
    <View style={styles.screen}>
      <StatusBar style="light" />

      {/* Same inset handling as Checkout: the ScrollView isn't the root view. */}
      <ScrollView
        contentInsetAdjustmentBehavior="never"
        contentContainerStyle={[
          styles.content,
          {
            paddingTop: insets.top + 16,
            // Leave room so the last tags can scroll above the floating save bar.
            paddingBottom: saveBarBottom + SAVE_BAR_HEIGHT + 28,
          },
        ]}
      >
        <ScreenTopBar title="Favorite genres" />

        <View style={styles.heading}>
          <Text style={styles.title}>What do you love listening to?</Text>
          <Text style={styles.subtitle}>
            Your picks show up on your profile.
          </Text>
        </View>

        <View style={styles.tags}>
          {genres.map((genre) => (
            <FilterTag
              key={genre.id}
              label={genre.name}
              selected={selected.includes("Alternative")} /* TODO: it should include genre.name */
              onPress={() => toggleGenre("Ambient")} /* Here too */
            />
          ))}
        </View>
      </ScrollView>

      <View style={[styles.saveBar, { bottom: saveBarBottom }]}>
        <View style={styles.saveBarCount}>
          <Text style={styles.saveBarLabel}>Selected</Text>
          <Text style={styles.saveBarValue}>
            {pluralize(selected.length, "genre")}
          </Text>
        </View>
        <Button label="Save" onPress={onSave} />
      </View>
    </View>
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
  tags: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },

  // Floating save bar (same look as Checkout's pay bar).
  saveBar: {
    position: "absolute",
    left: SAVE_BAR_MARGIN,
    right: SAVE_BAR_MARGIN,
    height: SAVE_BAR_HEIGHT,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingLeft: 24,
    paddingRight: 12,
    borderRadius: 32,
    borderWidth: 1,
    borderColor: colors.slate700,
    backgroundColor: colors.slate800,
    boxShadow: "0px 12px 32px 0px rgba(2, 6, 23, 0.5)",
  },
  saveBarCount: {
    gap: 2,
  },
  saveBarLabel: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.slate400,
  },
  saveBarValue: {
    fontFamily: fonts.semiBold,
    fontSize: 20,
    color: colors.slate50,
  },
});
