import type { ImageProps } from "expo-image";

// Placeholder catalog, taken from the Figma "Home" and "Album Details" frames.
// This will be replaced by a Supabase query once the backend is set up.
// Only "purple light" has details in the design: the genres and the other albums'
// details are made up so the screens have something to show.

export const genres = ["Rock", "Pop", "Jazz", "Electro"] as const;
export type Genre = (typeof genres)[number];

export const formats = ["Vinyl", "CD", "Cassette"] as const;
export type Format = (typeof formats)[number];

export type Track = {
  title: string;
  durationSeconds: number;
};

export type Album = {
  id: string;
  title: string;
  artist: string;
  year: number;
  genre: Genre;
  /** Finer-grained styles shown under the artist, e.g. "Electronic · Synthwave". */
  styles: string[];
  description: string;
  /** Integer cents (2999 = $29.99), like Stripe, to avoid floating-point rounding bugs. */
  priceCents: number;
  /** Original price when the album is on sale, shown struck through. Unset = not on sale. */
  compareAtPriceCents?: number;
  tracks: Track[];
  cover: ImageProps["source"];
};

// Shorthand for track durations: t("Neon Drive", 4, 12) → 4:12.
function t(title: string, minutes: number, seconds: number): Track {
  return { title, durationSeconds: minutes * 60 + seconds };
}

export const albums: Album[] = [
  {
    id: "the-burst",
    title: "The Burst",
    artist: "Vela Marlowe",
    year: 2021,
    genre: "Rock",
    styles: ["Rock", "Indie"],
    description:
      "Vela Marlowe's loudest record yet: fuzzed-out guitars, live drums tracked in one room and choruses built for festival crowds.",
    priceCents: 2799,
    tracks: [
      t("Fuse", 3, 21),
      t("The Burst", 4, 2),
      t("Paper Planes", 3, 47),
      t("Undertow", 4, 15),
      t("Glass Jaw", 3, 9),
      t("Wildfire Season", 5, 1),
      t("Last Light", 4, 38),
    ],
    cover: require("@/assets/images/albums/the-burst.jpg"),
  },
  {
    id: "purple-light",
    title: "purple light",
    artist: "Night Arcade",
    year: 2019,
    genre: "Electro",
    styles: ["Electronic", "Synthwave"],
    description:
      "Night Arcade’s debut is a late-night drive through neon city lights: warm analog synths, pulsing drum machines and dreamy vocals. Pressed on 180g violet vinyl with a printed inner sleeve.",
    priceCents: 2999,
    compareAtPriceCents: 3499,
    tracks: [
      t("Neon Drive", 4, 12),
      t("purple light", 3, 48),
      t("Afterglow", 4, 31),
      t("Static Hearts", 3, 57),
      t("Midnight Arcade", 4, 5),
      t("Chrome Skyline", 3, 52),
      t("Tape Decay", 4, 20),
      t("Overdrive", 4, 1),
      t("Signal Lost", 3, 44),
      t("Sunrise on Route 9", 4, 30),
    ],
    cover: require("@/assets/images/albums/purple-light.jpg"),
  },
  {
    id: "grown-up",
    title: "Grown Up",
    artist: "Juno Halberg",
    year: 2023,
    genre: "Pop",
    styles: ["Pop", "Singer-songwriter"],
    description:
      "A bittersweet coming-of-age record about leaving home, with bright pop hooks over honest, diary-like lyrics.",
    priceCents: 2499,
    tracks: [
      t("Moving Boxes", 3, 12),
      t("Grown Up", 3, 34),
      t("Kitchen Lights", 2, 58),
      t("Twenty-Two", 3, 41),
      t("Call Your Mother", 3, 26),
      t("Sunday Again", 4, 3),
    ],
    cover: require("@/assets/images/albums/grown-up.jpg"),
  },
  {
    id: "advent",
    title: "Advent",
    artist: "Lumen Tides",
    year: 2018,
    genre: "Jazz",
    styles: ["Jazz", "Modal"],
    description:
      "A quartet recorded live to tape over two winter nights: long modal improvisations, brushed drums and a warm upright bass.",
    priceCents: 3299,
    compareAtPriceCents: 3899,
    tracks: [
      t("First Candle", 6, 42),
      t("Advent", 8, 15),
      t("Snowfall Blues", 5, 37),
      t("Lantern", 7, 4),
      t("Still Water", 9, 21),
    ],
    cover: require("@/assets/images/albums/advent.jpg"),
  },
  {
    id: "horizon",
    title: "horizon",
    artist: "Sienna Kade",
    year: 2020,
    genre: "Pop",
    styles: ["Pop", "Dream pop"],
    description:
      "Hazy guitars and layered vocals that sound like the last hour of a summer day. Sienna Kade's most intimate record.",
    priceCents: 2599,
    tracks: [
      t("Coastline", 3, 49),
      t("horizon", 4, 11),
      t("Golden Hour", 3, 36),
      t("Salt", 3, 2),
      t("Drift", 4, 27),
      t("Lighthouse", 3, 55),
      t("Tides", 5, 8),
    ],
    cover: require("@/assets/images/albums/horizon.jpg"),
  },
  {
    id: "kick-it",
    title: "KICK IT!!!",
    artist: "Oskar Wren",
    year: 2024,
    genre: "Electro",
    styles: ["Electronic", "House"],
    description:
      "Peak-time house built for the dancefloor: chopped vocals, rolling basslines and a kick drum that never lets up.",
    priceCents: 2299,
    tracks: [
      t("Warm Up", 4, 30),
      t("KICK IT!!!", 5, 12),
      t("Strobe", 6, 3),
      t("Bassline Theory", 5, 44),
      t("4AM", 6, 27),
      t("Afterparty", 5, 19),
    ],
    cover: require("@/assets/images/albums/kick-it.jpg"),
  },
];
