import { Image } from "expo-image";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useMemo, useState } from "react";
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Button } from "@/components/Button";
import { FilterTag } from "@/components/FilterTag";
import { WishlistItem } from "@/components/WishlistItem";
import { colors, fonts } from "@/constants/theme";
import { albums, type Album, type Format, formats } from "@/data/albums";
import { useCart } from "@/utils/cart-store";
import { pluralize } from "@/utils/cart-summary";
import { formatPrice } from "@/utils/format";
import { useToast } from "@/utils/toast-store";
import { useWishlist } from "@/utils/wishlist-store";

const SCREEN_PADDING = 25;

type Filter = "All" | "On sale" | Format;
const filters: Filter[] = ["All", "On sale", ...formats];

// Tapping the sort button moves to the next option in this list.
const sortOptions = [
  { label: "Recently added", compare: null },
  { label: "Price: low to high", compare: (a: Album, b: Album) => a.priceCents - b.priceCents },
  { label: "Price: high to low", compare: (a: Album, b: Album) => b.priceCents - a.priceCents },
] as const;

export default function Wished() {
  const insets = useSafeAreaInsets();
  const wishlist = useWishlist((state) => state.items);
  const removeFromWishlist = useWishlist((state) => state.removeAlbum);
  const addToCart = useCart((state) => state.addAlbum);
  const showToast = useToast((state) => state.showToast);

  const [filter, setFilter] = useState<Filter>("All");
  const [sortIndex, setSortIndex] = useState(0);

  const visibleItems = useMemo(() => {
    // The store only keeps ids: join with the catalog, like useCartSummary does.
    const items = wishlist.flatMap((item) => {
      const album = albums.find((a) => a.id === item.id);
      return album ? [{ ...item, album }] : [];
    });

    const filtered = items.filter((item) => {
      if (filter === "All") return true;
      if (filter === "On sale") return item.album.compareAtPriceCents !== undefined;
      return item.format === filter;
    });

    const { compare } = sortOptions[sortIndex];
    // filter already returned a new array, so sorting it in place leaves the
    // store's order (newest first) untouched.
    return compare ? filtered.sort((a, b) => compare(a.album, b.album)) : filtered;
  }, [wishlist, filter, sortIndex]);

  const visibleTotal = visibleItems.reduce((sum, item) => sum + item.album.priceCents, 0);

  function onSort() {
    const nextIndex = (sortIndex + 1) % sortOptions.length;
    setSortIndex(nextIndex);
    showToast({ title: "Sorted", message: sortOptions[nextIndex].label });
  }

  function onRemove(album: Album) {
    removeFromWishlist(album.id);
    showToast({ title: "Removed from wishlist", message: album.title });
  }

  function onAddToCart(album: Album, format: Format) {
    addToCart({ id: album.id, format, quantity: 1 });
    showToast({
      title: "Added to cart",
      message: `${album.title} · ${format}`,
      actionLabel: "View cart",
      onAction: () => router.navigate("/cart"),
    });
  }

  function onAddAllToCart() {
    visibleItems.forEach((item) => addToCart({ id: item.id, format: item.format, quantity: 1 }));
    showToast({ title: "Added to cart", message: pluralize(visibleItems.length, "album") });
    router.navigate("/cart");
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

      <View style={styles.topBar}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Go to home"
          onPress={() => router.navigate("/home")}
          style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}
        >
          <Image source={require("@/assets/images/arrow-left.svg")} style={styles.icon} />
        </Pressable>
        <Text style={styles.topBarTitle}>Wishlist</Text>
        {wishlist.length > 0 ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Sort, currently ${sortOptions[sortIndex].label}`}
            onPress={onSort}
            style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}
          >
            <Image source={require("@/assets/images/arrow-up-down.svg")} style={styles.icon} />
          </Pressable>
        ) : (
          // Keeps the title centered when the sort button is hidden.
          <View style={styles.iconButtonSpacer} />
        )}
      </View>

      {wishlist.length === 0 ? (
        <View style={styles.empty}>
          <View style={styles.emptyIconCircle}>
            <Image source={require("@/assets/images/heart-rose.svg")} style={styles.emptyIcon} />
          </View>
          <Text style={styles.sectionTitle}>Your wishlist is empty</Text>
          <Text style={styles.emptyText}>
            Tap the heart on any album to save it here. We’ll let you know when one goes on sale.
          </Text>
          <Button
            label="Browse albums"
            style={styles.largeButton}
            onPress={() => router.navigate("/home")}
          />
        </View>
      ) : (
        <>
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

          <View style={styles.items}>
            <View style={styles.itemsHeader}>
              <Text style={styles.sectionTitle}>Saved albums</Text>
              <Text style={styles.itemsCount}>{pluralize(visibleItems.length, "album")}</Text>
            </View>
            {visibleItems.length > 0 ? (
              visibleItems.map((item) => (
                <WishlistItem
                  key={item.id}
                  album={item.album}
                  format={item.format}
                  onRemove={() => onRemove(item.album)}
                  onAddToCart={() => onAddToCart(item.album, item.format)}
                />
              ))
            ) : (
              <Text style={styles.noMatches}>No albums match this filter.</Text>
            )}
          </View>

          {visibleItems.length > 0 && (
            <Button
              label={`Add all to cart · ${formatPrice(visibleTotal)}`}
              style={styles.largeButton}
              onPress={onAddAllToCart}
            />
          )}
        </>
      )}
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
  },
  pressed: {
    opacity: 0.7,
  },

  // Top bar: back button, title, sort button.
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  iconButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.slate800,
  },
  iconButtonSpacer: {
    width: 48,
    height: 48,
  },
  icon: {
    width: 22,
    height: 22,
  },
  topBarTitle: {
    fontFamily: fonts.medium,
    fontSize: 16,
    color: colors.slate200,
  },

  sectionTitle: {
    fontFamily: fonts.medium,
    fontSize: 20,
    color: colors.slate50,
  },
  largeButton: {
    paddingVertical: 16,
  },

  // Empty state.
  empty: {
    alignItems: "center",
    gap: 16,
    paddingTop: 120,
  },
  emptyIconCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: colors.slate700,
    backgroundColor: colors.slate800,
  },
  emptyIcon: {
    width: 40,
    height: 40,
  },
  emptyText: {
    maxWidth: 300,
    fontFamily: fonts.light,
    fontSize: 14,
    lineHeight: 20,
    color: colors.slate400,
    textAlign: "center",
    // Figma adds an 8px spacer before the button, on top of the 16px gap.
    marginBottom: 8,
  },

  // Filter tags.
  filterScroll: {
    marginHorizontal: -SCREEN_PADDING,
  },
  filters: {
    gap: 8,
    paddingHorizontal: SCREEN_PADDING,
  },

  // Saved albums.
  items: {
    gap: 12,
  },
  itemsHeader: {
    flexDirection: "row",
    alignItems: "baseline",
    justifyContent: "space-between",
  },
  itemsCount: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.slate400,
  },
  noMatches: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.slate300,
  },
});
