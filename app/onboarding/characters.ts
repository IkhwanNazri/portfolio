export type Character = {
  id: string;
  name: string;
  label: string;
  src: string;
  poster?: string;
  // Small card picture. Leave empty to show the placeholder.
  thumb?: string;
  // Where the visitor lands after picking this character. No hero = not ready yet.
  hero?: VideoHero | StudioHero;
};

export type VideoHero = { kind: "video"; title: string; video: string; poster: string };

export type Polaroid = {
  caption: string;
  // Leave empty to show the placeholder.
  image: string;
};

export type StudioHero = {
  kind: "studio";
  // Big text behind the cutout.
  name: string;
  // Transparent PNG/WebP, cropped at the waist.
  cutout: string;
  // Up to 4: first two pop up on the left, the rest on the right.
  polaroids: Polaroid[];
  // Floating stickers around the cutout.
  tools: string[];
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
    hero: {
      kind: "studio",
      name: "Ikhwan Nazri",
      cutout: "/images/ikhwan-guardian-cutout.webp",
      polaroids: [
        { caption: "Projek 1", image: "" },
        { caption: "Projek 2", image: "" },
        { caption: "Projek 3", image: "" },
        { caption: "Projek 4", image: "" },
      ],
      tools: ["Illustrator", "Photoshop", "Canva", "CorelDRAW"],
    },
  },
  {
    id: "executive",
    name: "Executive",
    label: "Portrait",
    src: "/models/executive-portrait.glb",
    thumb: "",
    hero: {
      kind: "video",
      title: "Web Programmer",
      video: "/videos/web-programmer.mp4",
      poster: "/videos/web-programmer-poster.jpg",
    },
  },
];
