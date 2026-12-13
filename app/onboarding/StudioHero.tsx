"use client";

import { useRef, type CSSProperties } from "react";
import type { StudioHero as StudioHeroConfig } from "./characters";
import { useParallax } from "./useParallax";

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

export const StudioHero = ({ hero, onBack }: StudioHeroProps) => {
  const scrollerRef = useRef<HTMLElement>(null);
  useParallax(scrollerRef);
  const [first, ...rest] = hero.name.toLowerCase().split(" ");

  return (
    <main
      ref={scrollerRef}
      className="studio-hero h-dvh overflow-y-auto overflow-x-hidden bg-[#ffd23f] text-text-dark"
      style={{ backgroundImage: PAPER }}
    >
      <button
        onClick={onBack}
        className="fixed right-4 top-4 z-50 -rotate-2 border-2 border-text-dark bg-white px-4 py-2 text-xs font-bold uppercase tracking-widest shadow-[3px_3px_0_var(--text-dark)] transition-transform active:translate-x-0.5 active:translate-y-0.5 active:shadow-none sm:right-8 sm:top-6"
      >
        Tukar karakter
      </button>

      {/* 190dvh of scroll with a sticky stage: the polaroids come in during that scroll. */}
      <section className="relative h-[190dvh]">
        <div className="sticky top-0 h-dvh overflow-hidden">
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
