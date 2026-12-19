import type { ImageProps } from "expo-image";

// Placeholder signed-in user, taken from the Figma "User Profile" frame.
// This will come from Supabase auth + a profiles table once the backend is set up.

export type UserProfile = {
  name: string;
  handle: string;
  memberSince: number;
  avatar: ImageProps["source"];
  stats: { albums: number; wishlist: number; orders: number };
  favoriteGenres: string[];
  collectionIds: string[]; // album ids from src/data/albums.ts
};

export const currentUser: UserProfile = {
  name: "Sandra Méndez",
  handle: "sandra.torres",
  memberSince: 2024,
  avatar: require("@/assets/images/profile-avatar-large.png"),
  stats: { albums: 24, wishlist: 12, orders: 5 },
  favoriteGenres: ["Electro", "Jazz", "Indie", "Lo-fi"],
  collectionIds: ["purple-light", "horizon"],
};
