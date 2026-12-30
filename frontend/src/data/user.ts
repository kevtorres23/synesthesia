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
  /* Saved cards. The first one is the default. */
  paymentMethods: PaymentMethod[];
};

// Taken from the Figma "Checkout" and "Payment Sheet" frames. The address will
// live in Supabase and the cards in Stripe: the app only ever sees a card's
// brand, last 4 digits and expiry, never the full number.
export type ShippingAddress = {
  name: string;
  phone: string;
  line1: string;
  /** Apartment, suite or floor. */
  line2?: string;
  city: string;
  /** State or province. */
  region: string;
  postalCode: string;
  country: string;
};

export type PaymentMethod = {
  id: string; // will be the Stripe PaymentMethod id (pm_...)
  brand: "Visa" | "Mastercard";
  last4: string;
  expMonth: number;
  expYear: number;
};

export const currentUser: UserProfile = {
  name: "Sandra Méndez",
  handle: "sandra.torres",
  memberSince: 2024, // Obtainable with SQL queries.
  avatar: require("@/assets/images/profile-avatar-large.png"),
  stats: { albums: 24, wishlist: 12, orders: 5 }, // Obtainable with SQL queries.
  favoriteGenres: ["Electro", "Jazz", "Indie", "Lo-fi"], // Obtainable with SQL queries.
  // Separate table.
  collectionIds: ["purple-light", "horizon"],
  // Separate table.
  shippingAddress: {
    name: "Sandra Ortiz",
    phone: "+1 512 555 0142",
    line1: "742 Evergreen Terrace",
    line2: "Apt 3B",
    city: "Austin",
    region: "TX",
    postalCode: "78701",
    country: "United States",
  },
  // For what I know, this data is not handled by Synesthesia, but by the payment gateway.
  paymentMethods: [
    { id: "visa-4242", brand: "Visa", last4: "4242", expMonth: 8, expYear: 2028 },
    { id: "mastercard-5555", brand: "Mastercard", last4: "5555", expMonth: 11, expYear: 2027 },
  ],
};
