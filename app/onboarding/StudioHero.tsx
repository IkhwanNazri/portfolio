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
  { left: "7%", top: "34%", rotate: -12, size: "clamp(3.5rem,9vw,6.5rem)", speed: -0.25 },
  { left: "78%", top: "26%", rotate: 9, size: "clamp(3.25rem,8vw,6rem)", speed: -0.4 },
  { left: "13%", top: "62%", rotate: 6, size: "clamp(3rem,7vw,5.25rem)", speed: -0.15 },
  { left: "78%", top: "41%", rotate: -7, size: "clamp(3.25rem,7.5vw,5.5rem)", speed: -0.3 },
];

// Scattered board: each polaroid gets its own tilt, nudge and parallax speed.
const POLAROID_LAYOUT = [
  { tilt: -6, nudge: "0rem", speed: 0.12, tape: "-rotate-6" },
  { tilt: 4, nudge: "3rem", speed: 0.22, tape: "rotate-3" },
  { tilt: -3, nudge: "-1rem", speed: 0.08, tape: "rotate-12" },
  { tilt: 7, nudge: "2rem", speed: 0.18, tape: "-rotate-3" },
];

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

      <section className="relative h-dvh overflow-hidden">
        <div className="absolute inset-x-0 top-[10dvh] z-0 sm:top-[7dvh]">
          <h1
            data-speed="0.35"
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
            <div key={tool.name} className="absolute z-20" style={{ left: spot.left, top: spot.top }}>
              <div data-speed={spot.speed}>
                <img
                  src={tool.logo}
                  alt={tool.name}
                  title={tool.name}
                  className="studio-logo block"
                  style={{ width: spot.size, filter: STICKER_EDGE, "--r": `${spot.rotate}deg`, "--d": `${0.7 + index * 0.12}s`, "--f": `${3 + index * 0.6}s` } as CSSProperties}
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

        <p className="studio-hint absolute bottom-4 left-1/2 z-30 -translate-x-1/2 rotate-1 bg-text-dark px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-white">
          Scroll, ada lagi ↓
        </p>
      </section>

      <section className="relative overflow-hidden border-t-4 border-dashed border-text-dark/70 bg-[#ff8a5b] px-5 pb-28 pt-16 sm:px-12" style={{ backgroundImage: PAPER }}>
        <h2 className="mb-12 -rotate-1 font-[family-name:var(--font-archivo-black)] text-4xl uppercase leading-none text-text-dark sm:text-6xl">
          Projek <span className="text-white [text-shadow:3px_3px_0_var(--text-dark)]">terpilih</span>
        </h2>
        <div className="grid grid-cols-2 gap-x-4 gap-y-14 sm:grid-cols-4 sm:gap-x-8">
          {hero.polaroids.map((polaroid, index) => {
            const layout = POLAROID_LAYOUT[index % POLAROID_LAYOUT.length];
            return (
              <div key={`${polaroid.caption}-${index}`} style={{ marginTop: layout.nudge }}>
                <figure data-speed={layout.speed} data-settle={layout.tilt} className="relative opacity-0">
                  <span className={`absolute -top-3 left-1/2 z-10 h-6 w-16 -translate-x-1/2 bg-white/60 ${layout.tape}`} aria-hidden />
                  <figcaption className="mb-2 w-fit bg-text-dark px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white sm:text-xs">
                    {polaroid.caption}
                  </figcaption>
                  <div className="bg-white p-2 pb-9 shadow-[5px_6px_0_rgba(26,26,26,0.85)] sm:p-3 sm:pb-12">
                    {polaroid.image ? (
                      <img src={polaroid.image} alt={polaroid.caption} className="aspect-square w-full object-cover" />
                    ) : (
                      <div className="flex aspect-square w-full items-center justify-center bg-[#f1ece2] text-[10px] font-bold uppercase tracking-widest text-text-dark/35">
                        Foto nanti
                      </div>
                    )}
                  </div>
                </figure>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
};
