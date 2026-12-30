import { Image } from "expo-image";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Fragment, useState } from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import * as ImagePicker from "expo-image-picker";
import { AlbumCard } from "@/components/AlbumCard";
import { Button } from "@/components/Button";
import { FilterTag } from "@/components/FilterTag";
import { colors, fonts } from "@/constants/theme";
import { collection } from "@/data/collection";
import { orders } from "@/data/orders";
import { currentUser } from "@/data/user";
import { useFavoriteGenres } from "@/utils/favorite-genres-store";
import { useToast } from "@/utils/toast-store";

const SCREEN_PADDING = 25;
const AVATAR_RING_SIZE = 112;
const AVATAR_RING_BORDER = 3;
const AVATAR_SIZE = 98;
const EDIT_BADGE_SIZE = 34;
const COLLECTION_PREVIEW_COUNT = 2;

export default function Profile() {
  const insets = useSafeAreaInsets();

  // Stateful variables.
  const [isPickerLoading, setIsPickerLoading] = useState(false);
  const [selectedImage, setSelectedImage] = useState("");
  const showToast = useToast((state) => state.showToast);

  const favoriteGenres = useFavoriteGenres((state) => state.genres);

  const user = currentUser;
  const stats: StatProps[] = [
    { label: "Albums", value: collection.length },
    { label: "Wishlist", value: user.stats.wishlist },
    { label: "Orders", value: orders.length, onPress: () => router.push("/home/orders") },
  ];

  // TODO(Kevin): profile picture picker flow.
  async function handleEditAvatar() {
    try {
      setIsPickerLoading(true);
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        allowsEditing: true,
        quality: 1,
      });

      // Cancelling is a normal choice: keep the current avatar, no message.
      if (!result.canceled) {
        setSelectedImage(result.assets[0].uri);
      }
    } catch {
      showToast({
        title: "Couldn't open your photos",
        message: "Please try again.",
      });
    } finally {
      setIsPickerLoading(false);
    }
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
          accessibilityLabel="Go back"
          onPress={() => router.back()}
          style={({ pressed }) => [
            styles.backButton,
            pressed && styles.pressed,
          ]}
        >
          <Image
            source={require("@/assets/images/arrow-left.svg")}
            style={styles.backIcon}
          />
        </Pressable>
        <Text style={styles.title}>My Profile</Text>
      </View>

      <View style={styles.identity}>
        <View style={styles.avatarRing}>
          <Image source={selectedImage ? { uri: selectedImage } : user.avatar} style={styles.avatar} />
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Change profile picture"
            onPress={handleEditAvatar}
            style={({ pressed }) => [
              styles.editBadge,
              pressed && styles.pressed,
            ]}
          >
            {!isPickerLoading ? (
              <Image
                source={require("@/assets/images/pencil.svg")}
                style={styles.editIcon}
              />
            ) : (
              <Text style={{color: "white"}}>...</Text>
            )}
          </Pressable>
        </View>

        <View style={styles.nameBlock}>
          <Text style={styles.name}>{user.name}</Text>
          <Text style={styles.handle}>
            @{user.handle} · Member since {user.memberSince}
          </Text>
        </View>
      </View>

      <View style={styles.stats}>
        {stats.map((stat, index) => (
          <Fragment key={stat.label}>
            {index > 0 && <View style={styles.divider} />}
            <Stat {...stat} />
          </Fragment>
        ))}
      </View>

      <View style={styles.section}>
        <SectionHeader
          title="Favorite genres"
          actionLabel="Edit"
          onActionPress={() => router.push("/home/favorite-genres")}
        />
        <View style={styles.tags}>
          {favoriteGenres.map((genre) => (
            <FilterTag key={genre} label={genre} selected />
          ))}
          <FilterTag
            label="+ Add"
            accessibilityLabel="Add favorite genres"
            onPress={() => router.push("/home/favorite-genres")}
          />
        </View>
      </View>

      <View style={styles.section}>
        <SectionHeader
          title="My collection"
          actionLabel="See all"
          onActionPress={() => router.push("/home/collection")}
        />
        <View style={styles.collectionRow}>
          {collection.slice(0, COLLECTION_PREVIEW_COUNT).map(({ album, format }) => (
            <AlbumCard
              key={`${album.id}-${format}`}
              album={album}
              style={styles.collectionCard}
            />
          ))}
        </View>
      </View>

      {/* TODO: sign out with Supabase auth */}
      <Button label="Log out" variant="ghost" />
    </ScrollView>
  );
}

type StatProps = {
  label: string;
  value: number;
  /** Makes the stat a button. */
  onPress?: () => void;
};

function Stat({ label, value, onPress }: StatProps) {
  const content = (
    <>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </>
  );

  if (!onPress) return <View style={styles.stat}>{content}</View>;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${label}: ${value}`}
      onPress={onPress}
      hitSlop={8}
      style={({ pressed }) => [styles.stat, pressed && styles.pressed]}
    >
      {content}
    </Pressable>
  );
}

type SectionHeaderProps = {
  title: string;
  actionLabel: string;
  onActionPress?: () => void;
};

function SectionHeader({
  title,
  actionLabel,
  onActionPress,
}: SectionHeaderProps) {
  return (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <Pressable accessibilityRole="button" onPress={onActionPress} hitSlop={8}>
        {({ pressed }) => (
          <Text style={[styles.sectionAction, pressed && styles.pressed]}>
            {actionLabel}
          </Text>
        )}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.slate900,
  },
  content: {
    gap: 30,
    paddingHorizontal: SCREEN_PADDING,
  },
  pressed: {
    opacity: 0.7,
  },

  // Top bar: centered title, back button pinned to the left edge.
  topBar: {
    height: 48,
    alignItems: "center",
    justifyContent: "center",
  },
  backButton: {
    position: "absolute",
    left: 0,
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.slate800,
  },
  backIcon: {
    width: 22,
    height: 22,
  },
  title: {
    fontFamily: fonts.semiBold,
    fontSize: 28,
    color: colors.slate50,
  },

  // Identity: avatar with edit badge, name and handle.
  identity: {
    alignItems: "center",
    gap: 16,
  },
  avatarRing: {
    width: AVATAR_RING_SIZE,
    height: AVATAR_RING_SIZE,
    borderRadius: AVATAR_RING_SIZE / 2,
    borderWidth: AVATAR_RING_BORDER,
    borderColor: colors.rose500,
    alignItems: "center",
    justifyContent: "center",
  },
  avatar: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: AVATAR_SIZE / 2,
  },
  editBadge: {
    position: "absolute",
    // Figma places the badge at 77,77 from the ring's outer edge. In React Native,
    // absolute children are positioned from inside the border, so subtract it.
    left: 77 - AVATAR_RING_BORDER,
    top: 77 - AVATAR_RING_BORDER,
    width: EDIT_BADGE_SIZE,
    height: EDIT_BADGE_SIZE,
    borderRadius: EDIT_BADGE_SIZE / 2,
    borderWidth: 3,
    borderColor: colors.slate900,
    backgroundColor: colors.rose500,
    alignItems: "center",
    justifyContent: "center",
  },
  editIcon: {
    width: 16,
    height: 16,
  },
  nameBlock: {
    alignItems: "center",
    gap: 6,
  },
  name: {
    fontFamily: fonts.semiBold,
    fontSize: 24,
    color: colors.slate50,
  },
  handle: {
    fontFamily: fonts.light,
    fontSize: 14,
    color: colors.slate400,
  },

  // Stats card.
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

  // Sections (Favorite genres, My collection).
  section: {
    gap: 16,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  sectionTitle: {
    fontFamily: fonts.medium,
    fontSize: 20,
    color: colors.slate50,
  },
  sectionAction: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.rose500,
  },
  tags: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  collectionRow: {
    flexDirection: "row",
    gap: 10,
  },
  collectionCard: {
    flex: 1,
  },
});
