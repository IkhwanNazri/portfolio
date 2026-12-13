export type Character = {
  id: string;
  name: string;
  label: string;
  src: string;
  poster?: string;
  // Small card picture. Leave empty to show the placeholder.
  thumb?: string;
};

// To add a character: drop the .glb (and a card picture) into public/ and add an entry.
export const CHARACTERS: Character[] = [
  {
    id: "guardian",
    name: "Guardian",
    label: "of the Golden Mask",
    src: "/models/ikhwan-guardian.glb",
    poster: "/models/ikhwan-guardian-poster.webp",
    thumb: "",
  },
  {
    id: "executive",
    name: "Executive",
    label: "Presence",
    src: "/models/executive-presence.glb",
    thumb: "",
  },
];
