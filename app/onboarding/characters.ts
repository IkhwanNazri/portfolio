export type Character = {
  id: string;
  name: string;
  label: string;
  src: string;
  poster?: string;
};

// Add a second model here: drop the .glb into public/models and add an entry.
export const CHARACTERS: Character[] = [
  {
    id: "guardian",
    name: "Guardian",
    label: "of the Golden Mask",
    src: "/models/ikhwan-guardian.glb",
    poster: "/models/ikhwan-guardian-poster.webp",
  },
  {
    id: "guardian-b",
    name: "Guardian B",
    label: "Placeholder, model kedua",
    src: "/models/ikhwan-guardian.glb",
    poster: "/models/ikhwan-guardian-poster.webp",
  },
];
