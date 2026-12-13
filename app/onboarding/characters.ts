export type Character = {
  id: string;
  name: string;
  // The role this character stands for; shown on the select card.
  label: string;
  // Accent for the select card and stage glow.
  accent: string;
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
  // Shown below the fold; they drift in with parallax as the visitor scrolls.
  polaroids: Polaroid[];
  // Floating logo stickers around the cutout (SVGs in public/logos).
  tools: { name: string; logo: string }[];
};

// To add a character: drop the .glb (and a card picture) into public/ and add an entry.
export const CHARACTERS: Character[] = [
  {
    id: "guardian",
    name: "Guardian",
    label: "Designer",
    accent: "#ffc629",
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
      tools: [
        { name: "Adobe Illustrator", logo: "/logos/illustrator.svg" },
        { name: "Adobe Photoshop", logo: "/logos/photoshop.svg" },
        { name: "Canva", logo: "/logos/canva.svg" },
        { name: "CorelDRAW", logo: "/logos/coreldraw.svg" },
      ],
    },
  },
  {
    id: "executive",
    name: "Executive",
    label: "Web Developer",
    accent: "#3b59ff",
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
