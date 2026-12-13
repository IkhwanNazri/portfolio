"use client";

import { useState } from "react";
import { CHARACTERS } from "./characters";
import { CharacterViewer } from "./CharacterViewer";
import { Hero } from "./Hero";
import { StudioHero } from "./StudioHero";

export default function OnboardingPage() {
  const [chosenId, setChosenId] = useState(CHARACTERS[0].id);
  const [entered, setEntered] = useState(false);
  const chosen = CHARACTERS.find((character) => character.id === chosenId) ?? CHARACTERS[0];
  const hero = chosen.hero;

  if (entered && hero?.kind === "video") {
    return <Hero character={{ ...chosen, hero }} onBack={() => setEntered(false)} />;
  }
  if (entered && hero?.kind === "studio") {
    return <StudioHero hero={hero} onBack={() => setEntered(false)} />;
  }

  return (
    <main className="flex h-dvh flex-col bg-bg-cream text-text-dark md:flex-row">
      <section className="relative min-h-0 flex-1">
        <div className="pointer-events-none absolute left-5 top-5 sm:left-8 sm:top-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent-blue">Pilih karakter</p>
          <h1 className="mt-1 font-[family-name:var(--font-archivo-black)] text-4xl uppercase leading-none sm:text-7xl">
            {chosen.name}
          </h1>
          <p className="mt-1 text-sm opacity-60">{chosen.label}</p>
        </div>
        <div className="relative z-10 h-full">
          <CharacterViewer key={chosen.id} character={chosen} interactive />
        </div>
        <div className="absolute bottom-4 left-5 right-5 z-20 flex items-end justify-between gap-3">
          <button
            onClick={() => setEntered(true)}
            disabled={!hero}
            className="bg-accent-blue px-6 py-3 text-sm font-bold uppercase tracking-widest text-white shadow-[4px_4px_0_var(--text-dark)] transition-transform active:translate-x-1 active:translate-y-1 active:shadow-none disabled:bg-text-dark/30 disabled:shadow-none"
          >
            {hero ? "Masuk" : "Akan datang"}
          </button>
          <p className="pointer-events-none text-right text-xs font-bold uppercase tracking-widest text-accent-blue">
            Seret untuk pusing
          </p>
        </div>
      </section>

      <nav
        aria-label="Karakter"
        className="flex shrink-0 gap-3 overflow-x-auto border-t-2 border-text-dark p-3 md:w-56 md:flex-col md:border-l-2 md:border-t-0 md:p-5"
      >
        {CHARACTERS.map((character, index) => {
          const active = character.id === chosen.id;
          return (
            <button
              key={character.id}
              onClick={() => setChosenId(character.id)}
              aria-pressed={active}
              className={`flex w-24 shrink-0 flex-col border-2 bg-white text-left transition-[transform,box-shadow] active:scale-95 md:w-full ${
                active ? "border-accent-blue shadow-[4px_4px_0_var(--accent-blue)]" : "border-text-dark hover:-translate-y-0.5"
              }`}
            >
              <div className="aspect-square w-full overflow-hidden border-b-2 border-inherit">
                {character.thumb ? (
                  <img src={character.thumb} alt="" className="h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[repeating-linear-gradient(45deg,#ece7dc_0_8px,#f4f1ea_8px_16px)] font-[family-name:var(--font-archivo-black)] text-2xl opacity-40">
                    0{index + 1}
                  </div>
                )}
              </div>
              <span className="truncate px-2 py-1.5 text-xs font-bold uppercase tracking-wider">{character.name}</span>
            </button>
          );
        })}
      </nav>
    </main>
  );
}
