"use client";

import { useRef, type CSSProperties } from "react";
import type { StudioHero as StudioHeroConfig } from "./characters";
import { useParallax } from "./useParallax";
import { ColorLoops } from "./ColorLoops";
import { StairsPreloader } from "./StairsPreloader";

type StudioHeroProps = {
  hero: StudioHeroConfig;
  onBack: () => void;
};

// Hand-placed, deliberately uneven spots. Percentages of the first screen.
const LOGO_SPOTS = [
  {
    left: "7%",
    top: "34%",
    rotate: -12,
    size: "clamp(3.5rem,9vw,6.5rem)",
    speed: -0.25,
  },
  {
    left: "78%",
    top: "26%",
    rotate: 9,
    size: "clamp(3.25rem,8vw,6rem)",
    speed: -0.4,
  },
  {
    left: "13%",
    top: "62%",
    rotate: 6,
    size: "clamp(3rem,7vw,5.25rem)",
    speed: -0.15,
  },
  {
    left: "78%",
    top: "41%",
    rotate: -7,
    size: "clamp(3.25rem,7.5vw,5.5rem)",
    speed: -0.3,
  },
];

// Around the figure, like the first version: two left, two right, overlapping the bottom edge.
const POLAROID_SPOTS = [
  { side: "left", offset: "-2%", tilt: -9, lift: "0rem" },
  { side: "left", offset: "14%", tilt: 5, lift: "-1.5rem" },
  { side: "right", offset: "14%", tilt: -4, lift: "-1.5rem" },
  { side: "right", offset: "-2%", tilt: 8, lift: "0rem" },
] as const;

// Fine grain so the flat yellow reads as paper, not a screen fill.
const PAPER =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .09 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

// A white die-cut edge around a transparent PNG, like a sticker.
const STICKER_EDGE =
  "drop-shadow(3px 0 0 #fff) drop-shadow(-3px 0 0 #fff) drop-shadow(0 3px 0 #fff) drop-shadow(0 -3px 0 #fff) drop-shadow(6px 8px 0 rgba(26,26,26,0.85))";

// Texture for the yellow stage: a halftone corner and the marks a designer actually leaves
// on a page (crop marks, a pen-tool curve with handles, a registration target, swatches).
const DesignDoodles = () => (
  <div aria-hidden className="pointer-events-none absolute inset-0 z-0 text-text-dark">
    <div className="absolute -right-24 -top-24 h-[60vmin] w-[60vmin] rounded-full opacity-[0.16] [background-image:radial-gradient(currentColor_1.6px,transparent_1.8px)] [background-size:11px_11px] [mask-image:radial-gradient(circle,black_30%,transparent_70%)]" />
    <div className="absolute -bottom-20 -left-20 h-[45vmin] w-[45vmin] rounded-full opacity-[0.12] [background-image:radial-gradient(currentColor_2px,transparent_2.2px)] [background-size:14px_14px] [mask-image:radial-gradient(circle,black_25%,transparent_70%)]" />
    <svg className="absolute left-[4%] top-[4%] h-10 w-10 opacity-40" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 0v8M0 12h8M12 12h28M12 12v28" />
    </svg>
    <svg className="absolute bottom-[4%] right-[4%] h-10 w-10 rotate-180 opacity-40" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 0v8M0 12h8M12 12h28M12 12v28" />
    </svg>
    <svg className="absolute right-[6%] top-[66%] hidden h-28 w-52 opacity-55 sm:block" viewBox="0 0 210 110" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M8 92C50 10 130 10 200 70" />
      <path d="M8 92 40 30M200 70 160 18" strokeDasharray="3 4" />
      <rect x="4" y="88" width="8" height="8" fill="#ffd23f" />
      <rect x="196" y="66" width="8" height="8" fill="#ffd23f" />
      <circle cx="40" cy="30" r="3.5" fill="currentColor" />
      <circle cx="160" cy="18" r="3.5" fill="currentColor" />
    </svg>
    <svg className="absolute left-[30%] top-[24%] h-9 w-9 opacity-35" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="18" cy="18" r="9" />
      <path d="M18 0v36M0 18h36" />
    </svg>
    <div className="absolute bottom-[30%] left-[3%] hidden -rotate-6 gap-1 sm:flex">
      {["#ff5c39", "#3b59ff", "#00b8a9", "#16181d"].map((swatch) => (
        <span key={swatch} className="h-6 w-6 border border-text-dark/50" style={{ background: swatch }} />
      ))}
    </div>
  </div>
);

export const StudioHero = ({ hero, onBack }: StudioHeroProps) => {
  const scrollerRef = useRef<HTMLElement>(null);
  useParallax(scrollerRef);
  const [first, ...rest] = hero.name.toLowerCase().split(" ");

  return (
    <main
      ref={scrollerRef}
      className="studio-hero h-dvh overflow-y-auto overflow-x-hidden bg-[#ffd23f] text-text-dark"
    >
      <StairsPreloader />
      <button
        onClick={onBack}
        className="glass squircle press fixed right-4 top-4 z-50 px-4 py-2 text-sm font-semibold sm:right-8 sm:top-6"
      >
        Tukar watak
      </button>

      {/* 190dvh of scroll with a sticky stage: the polaroids come in during that scroll. */}
      <section className="relative h-[190dvh]">
        <div className="sticky top-0 h-dvh overflow-hidden">
          <ColorLoops />
          <div aria-hidden className="pointer-events-none absolute inset-0" style={{ backgroundImage: PAPER }} />
          <DesignDoodles />
          <div className="absolute inset-x-0 top-[10dvh] z-0 sm:top-[7dvh]">
            <h1
              data-speed="0.1"
              className="studio-name -rotate-2 px-4 font-[family-name:var(--font-archivo-black)] text-[16vw] leading-[0.82] tracking-tight text-white [text-shadow:5px_5px_0_var(--text-dark)] sm:px-10 sm:text-[12.5vw]"
            >
              {first}
              <span className="block pl-[18vw] sm:inline sm:pl-0">
                {" "}
                {rest.join(" ")}
                <span className="text-accent-blue">.</span>
              </span>
            </h1>
          </div>

          {hero.tools.map((tool, index) => {
            const spot = LOGO_SPOTS[index % LOGO_SPOTS.length];
            return (
              <div
                key={tool.name}
                className="absolute z-20"
                style={{ left: spot.left, top: spot.top }}
              >
                <div data-speed={spot.speed}>
                  <img
                    src={tool.logo}
                    alt={tool.name}
                    title={tool.name}
                    className="studio-logo block"
                    style={
                      {
                        width: spot.size,
                        filter: STICKER_EDGE,
                        "--r": `${spot.rotate}deg`,
                        "--d": `${0.7 + index * 0.12}s`,
                        "--f": `${3 + index * 0.6}s`,
                      } as CSSProperties
                    }
                  />
                </div>
              </div>
            );
          })}

          <div className="absolute inset-x-0 bottom-0 z-10 flex justify-center">
            <div data-speed="0.12">
              <img
                src={hero.cutout}
                alt="Ikhwan Nazri"
                className="studio-cutout block h-[60dvh] w-auto max-w-none sm:h-[76dvh]"
                style={{ filter: STICKER_EDGE }}
              />
            </div>
          </div>

          {hero.polaroids.slice(0, 4).map((polaroid, index) => {
            const spot = POLAROID_SPOTS[index];
            return (
              <div
                key={`${polaroid.caption}-${index}`}
                className="absolute bottom-[-1.5rem] z-30 w-[21vw] max-w-44 sm:w-[13vw]"
                style={{ [spot.side]: spot.offset, marginBottom: spot.lift }}
              >
                <figure
                  data-reveal={index}
                  data-tilt={spot.tilt}
                  className="studio-polaroid"
                  style={{ rotate: `${spot.tilt}deg` }}
                >
                  <figcaption className="mx-auto mb-1 w-fit -rotate-2 bg-text-dark px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white sm:text-xs">
                    {polaroid.caption}
                  </figcaption>
                  <div className="relative bg-white p-1.5 pb-6 shadow-[4px_5px_0_rgba(26,26,26,0.85)] sm:p-2 sm:pb-8">
                    <span
                      className="absolute -top-2.5 left-1/2 h-5 w-12 -translate-x-1/2 rotate-3 bg-white/70"
                      aria-hidden
                    />
                    {polaroid.image ? (
                      <img
                        src={polaroid.image}
                        alt={polaroid.caption}
                        className="aspect-square w-full object-cover"
                      />
                    ) : (
                      <div className="flex aspect-square w-full items-center justify-center bg-[#f1ece2] text-[10px] font-bold uppercase tracking-widest text-text-dark/35">
                        Foto
                      </div>
                    )}
                  </div>
                </figure>
              </div>
            );
          })}

          <p className="studio-hint absolute bottom-4 left-1/2 z-40 rotate-1 bg-text-dark px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-white">
            Scroll ↓
          </p>
        </div>
      </section>
    </main>
  );
};
