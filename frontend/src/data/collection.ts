import { type Album, albums, type Format } from "@/data/albums";

export type CollectionEntry = {
  album: Album;
  format: Format;
};

// Placeholder for the albums the user owns, taken from the Figma "My Collection"
// frame. Newest first. Only ids are written here, like in a database table:
// the album details are joined in below.
// TODO: load this from Supabase (collection table) once auth is set up.
const ownedAlbums: { albumId: string; format: Format }[] = [
  { albumId: "purple-light", format: "Vinyl" },
  { albumId: "horizon", format: "Cassette" },
  { albumId: "the-burst", format: "CD" },
  { albumId: "grown-up", format: "Vinyl" },
  { albumId: "advent", format: "CD" },
  { albumId: "kick-it", format: "Cassette" },
];

export const collection: CollectionEntry[] = ownedAlbums.flatMap(({ albumId, format }) => {
  const album = albums.find((a) => a.id === albumId);
  return album ? [{ album, format }] : [];
});
