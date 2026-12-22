import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Fragment, useEffect, useRef, useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Button } from "@/components/Button";
import { FilterTag } from "@/components/FilterTag";
import { Toast } from "@/components/Toast";
import { colors, fonts } from "@/constants/theme";
import { albums, Format, formats } from "@/data/albums";
import { formatDuration, formatPrice, formatTotalLength } from "@/utils/format";
import { CartItem } from "@/utils/types";
import { useCart } from "@/utils/cart-store";

const SCREEN_PADDING = 25;
const COVER_STACK_WIDTH = 340;
const COVER_STACK_HEIGHT = 300;
const VINYL_BORDER = 1;
const PURCHASE_BAR_HEIGHT = 80;
const PURCHASE_BAR_MARGIN = 16;
const TOAST_GAP = 12;
const TOAST_DURATION_MS = 2500;

// Rings on the vinyl, from the outside in.
const grooves = [
  {
    offset: 17,
    size: 234,
    source: require("@/assets/images/vinyl/groove-1.svg"),
  },
  {
    offset: 35,
    size: 198,
    source: require("@/assets/images/vinyl/groove-2.svg"),
  },
  {
    offset: 53,
    size: 162,
    source: require("@/assets/images/vinyl/groove-3.svg"),
  },
  {
    offset: 70,
    size: 128,
    source: require("@/assets/images/vinyl/groove-4.svg"),
  },
];

// Dynamic route: the [id] in the filename matches /album/purple-light, /album/advent, ...
export default function AlbumDetails() {
  const addAlbumToCart = useCart((cartState) => cartState.addAlbum);
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const [selectedFormat, setSelectedFormat] = useState<Format>("Vinyl");
  // What the toast says, or null when it's hidden. `key` changes on every tap,
  // so tapping again re-mounts the toast and replays its entering animation.
  const [toast, setToast] = useState<{ key: number; message: string } | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Clear the pending timer if the user leaves the screen before it fires,
  // so we never call setToast on an unmounted screen.
  useEffect(() => {
    return () => {
      if (toastTimer.current) clearTimeout(toastTimer.current);
    };
  }, []);

  const album = albums.find((a) => a.id === id);

  // This screen sits outside NativeTabs (root Stack), so nothing adds the
  // safe area for us: we add the top inset ourselves on both platforms.
  const paddingTop = insets.top + 16;

  if (!album) {
    return (
      <View style={[styles.screen, styles.notFound, { paddingTop }]}>
        <StatusBar style="light" />
        <Text style={styles.sectionTitle}>Album not found</Text>
        <Button label="Go back" variant="ghost" onPress={() => router.back()} />
      </View>
    );
  }

  function onAddToCart() {
    if (!album) return;

    const addedAlbum: CartItem = {
      id: album.id,
      quantity: 1,
      format: selectedFormat,
    };

    addAlbumToCart(addedAlbum);
    showToast(`${album.title} · ${selectedFormat}`);
  }

  function showToast(message: string) {
    // Restart the countdown on every tap, so quick repeated taps don't hide
    // the new toast early with the previous tap's timer.
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast((previous) => ({ key: (previous?.key ?? 0) + 1, message }));
    toastTimer.current = setTimeout(() => setToast(null), TOAST_DURATION_MS);
  }

  function onViewCart() {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast(null);
    router.navigate("/cart");
  }

  const totalSeconds = album.tracks.reduce(
    (sum, track) => sum + track.durationSeconds,
    0,
  );
  const stats = [
    { label: "Released", value: String(album.year) },
    { label: "Tracks", value: String(album.tracks.length) },
    { label: "Length", value: formatTotalLength(totalSeconds) },
  ];
  const coverScale = Math.min(
    1,
    (width - SCREEN_PADDING * 2) / COVER_STACK_WIDTH,
  );
  const purchaseBarBottom = insets.bottom + PURCHASE_BAR_MARGIN;

  function onChangeFormat(newFormat: Format) {
    setSelectedFormat(newFormat);
  }

  return (
    <View style={styles.screen}>
      <StatusBar style="light" />

      <ScrollView
        contentContainerStyle={[
          styles.content,
          {
            paddingTop,
            // Leave room so the last track can scroll above the floating purchase bar.
            paddingBottom: purchaseBarBottom + PURCHASE_BAR_HEIGHT + 30,
          },
        ]}
      >
        <View style={styles.topBar}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Go back"
            onPress={() => router.back()}
            style={({ pressed }) => [
              styles.iconButton,
              pressed && styles.pressed,
            ]}
          >
            <Image
              source={require("@/assets/images/arrow-left.svg")}
              style={styles.icon}
            />
          </Pressable>
          <Text style={styles.topBarTitle}>Album details</Text>
          {/* TODO: add/remove from the wishlist once it's stored in Supabase */}
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Add to wishlist"
            style={({ pressed }) => [
              styles.iconButton,
              pressed && styles.pressed,
            ]}
          >
            <Image
              source={require("@/assets/images/heart.svg")}
              style={styles.icon}
            />
          </Pressable>
        </View>

        <View
          style={{
            width: COVER_STACK_WIDTH * coverScale,
            height: COVER_STACK_HEIGHT * coverScale,
          }}
        >
          <View
            style={[styles.coverStack, { transform: [{ scale: coverScale }] }]}
          >
            <View style={styles.vinyl}>
              {grooves.map((groove) => (
                <Image
                  key={groove.size}
                  source={groove.source}
                  style={[
                    styles.vinylLayer,
                    {
                      // Absolute children are positioned from inside the border, so subtract it.
                      left: groove.offset - VINYL_BORDER,
                      top: groove.offset - VINYL_BORDER,
                      width: groove.size,
                      height: groove.size,
                    },
                  ]}
                />
              ))}
              {/* The label is the album's own cover art, cropped to a circle. */}
              <Image
                source={album.cover}
                style={styles.vinylLabel}
                contentFit="cover"
              />
              <Image
                source={require("@/assets/images/vinyl/spindle-hole.svg")}
                style={styles.spindleHole}
              />
            </View>

            <Image
              source={album.cover}
              style={styles.cover}
              contentFit="cover"
              transition={150}
              accessibilityLabel={`${album.title} cover`}
            />
          </View>
        </View>

        <View style={styles.albumInfo}>
          <Text style={styles.albumTitle}>{album.title}</Text>
          <Text style={styles.artist}>{album.artist}</Text>
          <Text style={styles.meta}>
            {[...album.styles, album.year].join(" · ")}
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Format</Text>
          <View style={styles.formatOptions}>
            {formats.map((f) => (
              <FilterTag
                onPress={() => onChangeFormat(f)}
                key={f}
                label={f}
                selected={selectedFormat === f}
              />
            ))}
          </View>
        </View>

        <View style={styles.stats}>
          {stats.map((stat, index) => (
            <Fragment key={stat.label}>
              {index > 0 && <View style={styles.divider} />}
              <View style={styles.stat}>
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
            </Fragment>
          ))}
        </View>

        <View style={styles.about}>
          <Text style={styles.sectionTitle}>About this album</Text>
          <Text style={styles.description}>{album.description}</Text>
        </View>

        <View style={styles.tracklist}>
          <View style={styles.tracklistHeader}>
            <Text style={styles.sectionTitle}>Tracklist</Text>
          </View>

          {/*I decided to show the full tracklist instead of just a part of it, as it was designed on Figma*/}
          {album.tracks.map((track, index, visible) => (
            <View
              key={track.title}
              style={[
                styles.trackRow,
                index < visible.length - 1 && styles.trackRowDivider,
              ]}
            >
              <Text style={styles.trackNumber}>
                {String(index + 1).padStart(2, "0")}
              </Text>
              <Text
                style={[
                  styles.trackTitle,
                  // Highlight the title track, as in the design.
                  track.title === album.title && styles.trackTitleHighlighted,
                ]}
                numberOfLines={1}
              >
                {track.title}
              </Text>
              <Text style={styles.trackDuration}>
                {formatDuration(track.durationSeconds)}
              </Text>
            </View>
          ))}
        </View>
      </ScrollView>

      {toast && (
        <Toast
          key={toast.key}
          title="Added to cart"
          message={toast.message}
          actionLabel="View cart"
          onAction={onViewCart}
          style={[
            styles.toast,
            { bottom: purchaseBarBottom + PURCHASE_BAR_HEIGHT + TOAST_GAP },
          ]}
        />
      )}

      <View style={[styles.purchaseBar, { bottom: purchaseBarBottom }]}>
        <View style={styles.price}>
          <Text style={styles.priceLabel}>Price</Text>
          <Text style={styles.priceValue}>{formatPrice(album.priceCents)}</Text>
        </View>
        <Button label="Add to cart" onPress={onAddToCart} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.slate900,
  },
  notFound: {
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
  },
  content: {
    gap: 30,
    paddingHorizontal: SCREEN_PADDING,
  },
  pressed: {
    opacity: 0.7,
  },

  // Top bar: back button, title, wishlist button.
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
  icon: {
    width: 22,
    height: 22,
  },
  topBarTitle: {
    fontFamily: fonts.medium,
    fontSize: 16,
    color: colors.slate200,
  },

  // Cover with a vinyl record peeking out behind it.
  coverStack: {
    width: COVER_STACK_WIDTH,
    height: COVER_STACK_HEIGHT,
    transformOrigin: "top left",
  },
  vinyl: {
    position: "absolute",
    left: 70,
    top: 10,
    width: 270,
    height: 270,
    borderRadius: 135,
    borderWidth: VINYL_BORDER,
    borderColor: colors.slate700,
    overflow: "hidden",
    // CSS gradients are built into React Native now: no extra library needed.
    backgroundImage:
      "linear-gradient(135deg, rgb(51, 64, 84) 25%, rgb(15, 23, 41) 47.5%, rgb(3, 5, 18) 75%)",
  },
  vinylLayer: {
    position: "absolute",
  },
  vinylLabel: {
    position: "absolute",
    left: 88 - VINYL_BORDER,
    top: 88 - VINYL_BORDER,
    width: 92,
    height: 92,
    borderRadius: 46,
  },
  spindleHole: {
    position: "absolute",
    left: 129 - VINYL_BORDER,
    top: 129 - VINYL_BORDER,
    width: 10,
    height: 10,
  },
  cover: {
    position: "absolute",
    left: 0,
    top: 0,
    width: 290,
    height: 290,
    borderRadius: 24,
    // Same syntax as CSS box-shadow: the rose glow under the cover.
    boxShadow: "0px 20px 40px 0px #F43F5E47",
  },

  // Title, artist and styles.
  albumInfo: {
    gap: 6,
  },
  albumTitle: {
    fontFamily: fonts.semiBold,
    fontSize: 30,
    color: colors.slate50,
  },
  artist: {
    fontFamily: fonts.medium,
    fontSize: 18,
    color: colors.rose500,
  },
  meta: {
    fontFamily: fonts.light,
    fontSize: 14,
    color: colors.slate400,
  },

  section: {
    gap: 12,
  },
  sectionTitle: {
    fontFamily: fonts.medium,
    fontSize: 20,
    color: colors.slate50,
  },
  formatOptions: {
    flexDirection: "row",
    gap: 10,
  },

  // Stats card: same look as the one on the Profile screen.
  stats: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 8,
    paddingVertical: 18,
    borderRadius: 20,
    backgroundColor: colors.slate800,
  },
  stat: {
    flex: 1,
    alignItems: "center",
    gap: 4,
  },
  statValue: {
    fontFamily: fonts.semiBold,
    fontSize: 22,
    color: colors.slate50,
  },
  statLabel: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.slate400,
  },
  divider: {
    width: 1,
    height: 36,
    backgroundColor: colors.slate700,
  },

  about: {
    gap: 10,
  },
  description: {
    fontFamily: fonts.light,
    fontSize: 14,
    lineHeight: 21,
    color: colors.slate300,
  },

  // Tracklist.
  tracklist: {
    gap: 4,
  },
  tracklistHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingBottom: 6,
  },
  seeAll: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.rose500,
  },
  trackRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    paddingVertical: 12,
  },
  trackRowDivider: {
    borderBottomWidth: 1,
    borderBottomColor: colors.slate800,
  },
  trackNumber: {
    width: 22,
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.slate500,
  },
  trackTitle: {
    flex: 1,
    fontFamily: fonts.regular,
    fontSize: 16,
    color: colors.slate100,
  },
  trackTitleHighlighted: {
    color: colors.rose500,
  },
  trackDuration: {
    fontFamily: fonts.light,
    fontSize: 14,
    color: colors.slate400,
  },

  // "Added to cart" toast, floating just above the purchase bar.
  toast: {
    position: "absolute",
    left: PURCHASE_BAR_MARGIN,
    right: PURCHASE_BAR_MARGIN,
  },

  // Floating purchase bar, pinned to the bottom of the screen.
  purchaseBar: {
    position: "absolute",
    left: PURCHASE_BAR_MARGIN,
    right: PURCHASE_BAR_MARGIN,
    height: PURCHASE_BAR_HEIGHT,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingLeft: 24,
    paddingRight: 12,
    borderRadius: 32,
    borderWidth: 1,
    borderColor: colors.slate700,
    backgroundColor: colors.slate800,
    boxShadow: "0px 12px 32px 0px #02061780",
  },
  price: {
    gap: 2,
  },
  priceLabel: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.slate400,
  },
  priceValue: {
    fontFamily: fonts.semiBold,
    fontSize: 24,
    color: colors.slate50,
  },
});
