export type Character = {
  id: string;
  name: string;
  label: string;
  src: string;
  poster?: string;
  // Small card picture. Leave empty to show the placeholder.
  thumb?: string;
  // Where the visitor lands after picking this character. No hero = not ready yet.
  hero?: { title: string; video: string; poster: string };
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
    label: "Portrait",
    src: "/models/executive-portrait.glb",
    thumb: "",
    hero: {
      title: "Web Programmer",
      video: "/videos/web-programmer.mp4",
      poster: "/videos/web-programmer-poster.jpg",
    },
  },
];
