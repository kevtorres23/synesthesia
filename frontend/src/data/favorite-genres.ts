// Genres a user can pick for their profile, from the Figma "Favorite Genres" frame.
// Kept apart from `genres` in albums.ts: those are the catalog's filters, and
// someone can love a genre we don't sell yet.
export const favoriteGenreOptions = [
  "Alternative",
  "Ambient",
  "Blues",
  "Classical",
  "Electro",
  "Folk",
  "Funk",
  "Hip-hop",
  "House",
  "Indie",
  "Jazz",
  "Latin",
  "Lo-fi",
  "Metal",
  "Pop",
  "Punk",
  "R&B",
  "Reggae",
  "Rock",
  "Soul",
  "Synthwave",
  "Techno",
] as const;

export type FavoriteGenre = (typeof favoriteGenreOptions)[number];
