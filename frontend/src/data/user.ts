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
  shippingAddress: ShippingAddress;
  paymentMethod: PaymentMethod;
};

// Taken from the Figma "Checkout" frame. The address will live in Supabase and
// the card in Stripe: the app will only ever see the brand and last 4 digits.
export type ShippingAddress = {
  name: string;
  line1: string;
  cityLine: string;
  phone: string;
};

export type PaymentMethod = {
  brand: "Visa" | "Mastercard";
  last4: string;
};

export const currentUser: UserProfile = {
  name: "Sandra Méndez",
  handle: "sandra.torres",
  memberSince: 2024,
  avatar: require("@/assets/images/profile-avatar-large.png"),
  stats: { albums: 24, wishlist: 12, orders: 5 },
  favoriteGenres: ["Electro", "Jazz", "Indie", "Lo-fi"],
  collectionIds: ["purple-light", "horizon"],
  shippingAddress: {
    name: "Sandra Ortiz",
    line1: "742 Evergreen Terrace, Apt 3B",
    cityLine: "Austin, TX 78701 · United States",
    phone: "+1 512 555 0142",
  },
  paymentMethod: { brand: "Visa", last4: "4242" },
};
