import type { ImageProps } from "expo-image";

// Placeholder catalog, taken from the Figma "Home" frame.
// This will be replaced by a Supabase query once the backend is set up.
// Genres are not in the design: they are made up so the filter tags have something to filter.

export const genres = ["Rock", "Pop", "Jazz", "Electro"] as const;
export type Genre = (typeof genres)[number];

export type Album = {
  id: string;
  title: string;
  artist: string;
  year: number;
  genre: Genre;
  cover: ImageProps["source"];
};

export const albums: Album[] = [
  {
    id: "the-burst",
    title: "The Burst",
    artist: "Vela Marlowe",
    year: 2021,
    genre: "Rock",
    cover: require("@/assets/images/albums/the-burst.jpg"),
  },
  {
    id: "purple-light",
    title: "purple light",
    artist: "Night Arcade",
    year: 2019,
    genre: "Electro",
    cover: require("@/assets/images/albums/purple-light.jpg"),
  },
  {
    id: "grown-up",
    title: "Grown Up",
    artist: "Juno Halberg",
    year: 2023,
    genre: "Pop",
    cover: require("@/assets/images/albums/grown-up.jpg"),
  },
  {
    id: "advent",
    title: "Advent",
    artist: "Lumen Tides",
    year: 2018,
    genre: "Jazz",
    cover: require("@/assets/images/albums/advent.jpg"),
  },
  {
    id: "horizon",
    title: "horizon",
    artist: "Sienna Kade",
    year: 2020,
    genre: "Pop",
    cover: require("@/assets/images/albums/horizon.jpg"),
  },
  {
    id: "kick-it",
    title: "KICK IT!!!",
    artist: "Oskar Wren",
    year: 2024,
    genre: "Electro",
    cover: require("@/assets/images/albums/kick-it.jpg"),
  },
];
