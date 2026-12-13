"use client";

import { useCallback, useState } from "react";
import { CHARACTERS } from "./characters";
import { CharacterViewer } from "./CharacterViewer";
import { Hero } from "./Hero";
import { IntentChat } from "./IntentChat";
import { StudioHero } from "./StudioHero";

export default function OnboardingPage() {
  const [chosenId, setChosenId] = useState(CHARACTERS[0].id);
  const [entered, setEntered] = useState(false);
  const [intent, setIntent] = useState<string | null>(null);
  const handleAnswer = useCallback((value: string | null) => setIntent(value), []);
  const chosen = CHARACTERS.find((character) => character.id === chosenId) ?? CHARACTERS[0];
  const hero = chosen.hero;

  if (entered && hero?.kind === "video") {
    return <Hero character={{ ...chosen, hero }} onBack={() => setEntered(false)} />;
  }
  if (entered && hero?.kind === "studio") {
    return <StudioHero hero={hero} onBack={() => setEntered(false)} />;
  }

  const ready = Boolean(hero && intent);

  return (
    <main className="relative flex h-dvh flex-col overflow-hidden bg-[#dde2ea] text-text-dark md:flex-row">
      {/* Stage light in the role's colour: tells you which side you're on. */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[38%] h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 blur-3xl transition-[background-color] duration-500 md:left-[38%]"
        style={{ backgroundColor: chosen.accent }}
      />

      <section className="relative min-h-0 flex-1">
        <div className="pointer-events-none absolute left-5 top-5 z-0 sm:left-10 sm:top-9">
          <p className="text-sm font-semibold text-text-dark/60">Pilih watak kau</p>
          <h1 className="mt-1 font-[family-name:var(--font-archivo-black)] text-[13vw] leading-[0.9] tracking-[-0.02em] md:text-[7vw]">
            {chosen.label}
          </h1>
        </div>
        <div className="relative z-10 h-full">
          <CharacterViewer key={chosen.id} character={chosen} interactive />
        </div>
        {/* Floor shadow so the model stands on something. */}
        <div aria-hidden className="pointer-events-none absolute bottom-[6%] left-1/2 h-6 w-48 -translate-x-1/2 rounded-[50%] bg-text-dark/15 blur-md" />
        <p className="pointer-events-none absolute bottom-3 left-1/2 z-20 -translate-x-1/2 text-xs font-medium text-text-dark/50">
          Seret untuk pusing
        </p>
      </section>

      <aside className="relative z-20 flex shrink-0 flex-col gap-3 p-3 sm:p-5 md:w-[23rem] md:justify-end">
        <nav aria-label="Watak" className="grid grid-cols-2 gap-3">
          {CHARACTERS.map((character) => {
            const active = character.id === chosen.id;
            return (
              <button
                key={character.id}
                onClick={() => setChosenId(character.id)}
                aria-pressed={active}
                className={`glass squircle press relative flex flex-col overflow-hidden p-2 text-left transition-[outline-color] ${
                  active ? "outline-[3px] outline-offset-0" : "outline-0 opacity-80 hover:opacity-100"
                }`}
                style={{ outlineStyle: "solid", outlineColor: active ? character.accent : "transparent" }}
              >
                <div className="squircle aspect-[4/3] w-full overflow-hidden" style={{ backgroundColor: `${character.accent}33` }}>
                  {character.thumb ? (
                    <img src={character.thumb} alt="" className="h-full w-full object-cover" />
                  ) : character.poster ? (
                    <img src={character.poster} alt="" className="h-full w-full object-contain" />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center font-[family-name:var(--font-archivo-black)] text-3xl" style={{ color: character.accent }}>
                      {"</>"}
                    </div>
                  )}
                </div>
                <span className="px-1.5 pb-1 pt-2 text-sm font-bold">{character.label}</span>
                <span className="px-1.5 pb-1 text-xs text-text-dark/60">{character.name}</span>
              </button>
            );
          })}
        </nav>

        <div className="glass squircle flex flex-col gap-3 p-3 sm:p-4">
          <IntentChat role={chosen.label} onAnswer={handleAnswer} />
          <button
            onClick={() => setEntered(true)}
            disabled={!ready}
            className="squircle press w-full py-3.5 text-sm font-bold text-white transition-opacity disabled:opacity-35"
            style={{ backgroundColor: "#16181d" }}
          >
            {!hero ? "Akan datang" : intent ? `Teruskan sebagai ${chosen.label}` : "Jawab dulu soalan atas"}
          </button>
        </div>
      </aside>
    </main>
  );
}
