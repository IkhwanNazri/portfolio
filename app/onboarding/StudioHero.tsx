import type { CSSProperties } from "react";
import type { StudioHero as StudioHeroConfig } from "./characters";

type StudioHeroProps = {
  hero: StudioHeroConfig;
  onBack: () => void;
};

// Hand-placed spots so the stickers feel scattered, not gridded. Percentages of the stage.
const TOOL_SPOTS = [
  { left: "6%", top: "30%", rotate: -8 },
  { left: "74%", top: "24%", rotate: 6 },
  { left: "10%", top: "52%", rotate: 5 },
  { left: "70%", top: "48%", rotate: -5 },
];

const POLAROID_SPOTS = [
  { side: "left", offset: "-2%", rotate: -9, lift: "0rem" },
  { side: "left", offset: "14%", rotate: 5, lift: "-1.5rem" },
  { side: "right", offset: "14%", rotate: -4, lift: "-1.5rem" },
  { side: "right", offset: "-2%", rotate: 8, lift: "0rem" },
] as const;

const TOOL_COLORS = ["#ff7a59", "#3b59ff", "#00b8a9", "#1a1a1a"];

const ToolIcon = ({ index }: { index: number }) => {
  const paths = [
    "M4 20 L12 4 L20 20 M8 13 H16", // pen-ish A
    "M5 19c3 0 4-2 4-4s2-4 4-4 6-6 6-6-4 6-6 6", // brush stroke
    "M12 4a8 8 0 1 0 8 8", // open circle
    "M4 12c4-8 12-8 16 0-4 8-12 8-16 0z", // leaf/eye
  ];
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 sm:h-5 sm:w-5" fill="none" stroke="white" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={paths[index % paths.length]} />
    </svg>
  );
};

export const StudioHero = ({ hero, onBack }: StudioHeroProps) => {
  const [first, ...rest] = hero.name.toLowerCase().split(" ");

  return (
    <main className="studio-hero relative h-dvh overflow-hidden bg-[radial-gradient(ellipse_at_50%_45%,#ffe066_0%,#ffc629_55%,#f7b500_100%)] text-text-dark">
      <button
        onClick={onBack}
        className="absolute right-4 top-4 z-40 rounded-full border-2 border-text-dark bg-white px-4 py-2 text-xs font-bold uppercase tracking-widest shadow-[3px_3px_0_var(--text-dark)] transition-transform active:translate-x-0.5 active:translate-y-0.5 active:shadow-none sm:right-8 sm:top-6"
      >
        Tukar karakter
      </button>

      <h1 className="studio-name absolute inset-x-0 top-[9dvh] z-0 text-center font-[family-name:var(--font-archivo-black)] text-[15vw] leading-[0.85] tracking-tight text-white sm:top-[6dvh] sm:text-[11vw]">
        {first}
        <span className="block sm:inline">
          {" "}
          {rest.join(" ")}
          <span className="text-text-dark">.</span>
        </span>
      </h1>

      {hero.tools.map((tool, index) => {
        const spot = TOOL_SPOTS[index % TOOL_SPOTS.length];
        return (
          <div
            key={tool}
            className="studio-tool absolute z-20"
            style={{ left: spot.left, top: spot.top, "--r": `${spot.rotate}deg`, "--d": `${0.9 + index * 0.15}s`, "--f": `${3.2 + index * 0.5}s` } as CSSProperties}
          >
            <span className="flex items-center gap-1.5 rounded-full border-2 border-text-dark bg-white py-1 pl-1 pr-3 text-[11px] font-bold shadow-[3px_3px_0_var(--text-dark)] sm:gap-2 sm:text-sm">
              <span className="flex h-6 w-6 items-center justify-center rounded-full sm:h-8 sm:w-8" style={{ background: TOOL_COLORS[index % TOOL_COLORS.length] }}>
                <ToolIcon index={index} />
              </span>
              {tool}
            </span>
          </div>
        );
      })}

      <img
        src={hero.cutout}
        alt="Ikhwan Nazri"
        className="studio-cutout absolute bottom-0 left-1/2 z-10 h-[58dvh] w-auto max-w-none drop-shadow-[0_20px_30px_rgba(120,70,0,0.35)] sm:h-[74dvh]"
      />

      {hero.polaroids.slice(0, 4).map((polaroid, index) => {
        const spot = POLAROID_SPOTS[index];
        return (
          <figure
            key={`${polaroid.caption}-${index}`}
            className="studio-polaroid absolute bottom-[-1.5rem] z-30 w-[21vw] max-w-44 sm:w-[13vw]"
            style={{ [spot.side]: spot.offset, "--r": `${spot.rotate}deg`, "--lift": spot.lift, "--d": `${0.5 + index * 0.12}s` } as CSSProperties}
          >
            <figcaption className="mx-auto mb-1 w-fit -rotate-2 rounded-sm bg-text-dark px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white sm:text-xs">
              {polaroid.caption}
            </figcaption>
            <div className="bg-white p-1.5 pb-6 shadow-[0_10px_20px_rgba(90,50,0,0.3)] sm:p-2 sm:pb-8">
              {polaroid.image ? (
                <img src={polaroid.image} alt={polaroid.caption} className="aspect-square w-full object-cover" />
              ) : (
                <div className="flex aspect-square w-full items-center justify-center bg-[repeating-linear-gradient(-45deg,#f1ece2_0_6px,#e7e0d2_6px_12px)] text-[10px] font-bold uppercase tracking-widest text-text-dark/40">
                  Foto
                </div>
              )}
            </div>
          </figure>
        );
      })}
    </main>
  );
};
