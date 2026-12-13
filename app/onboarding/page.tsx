"use client";

import { useState } from "react";
import { CHARACTERS, type Character } from "./characters";
import { CharacterViewer } from "./CharacterViewer";

export default function OnboardingPage() {
  const [chosen, setChosen] = useState<Character | null>(null);

  if (chosen) {
    return (
      <main className="flex h-dvh flex-col bg-bg-cream text-text-dark">
        <header className="flex items-center justify-between border-b-2 border-text-dark px-5 py-4">
          <p className="text-xs font-bold uppercase tracking-[0.2em]">Pilihan kau</p>
          <button
            onClick={() => setChosen(null)}
            className="border-2 border-text-dark px-4 py-2 text-xs font-bold uppercase tracking-widest transition-transform hover:bg-text-dark hover:text-white active:scale-95"
          >
            Tukar
          </button>
        </header>
        <div className="relative flex-1">
          <CharacterViewer key={chosen.id} character={chosen} interactive />
          <div className="pointer-events-none absolute bottom-6 left-5 right-5 flex flex-col-reverse gap-2 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
            <h1 className="font-[family-name:var(--font-archivo-black)] text-4xl uppercase leading-none sm:text-7xl">
              {chosen.name}
            </h1>
            <p className="shrink-0 sm:pb-1 sm:text-right text-xs font-bold whitespace-nowrap uppercase tracking-widest text-accent-blue">
              Seret untuk pusing
            </p>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-dvh bg-bg-cream px-5 py-10 text-text-dark sm:px-10">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent-blue">Sebelum masuk</p>
      <h1 className="mt-2 font-[family-name:var(--font-archivo-black)] text-4xl uppercase leading-none sm:text-6xl">
        Pilih karakter
      </h1>
      <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5">
        {CHARACTERS.map((character, index) => (
          <button
            key={character.id}
            onClick={() => setChosen(character)}
            className="group flex flex-col border-2 border-text-dark bg-white text-left transition-[transform,box-shadow] hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[6px_6px_0_var(--accent-blue)] active:scale-[0.98] focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-accent-blue"
          >
            <div className="h-64 border-b-2 border-text-dark sm:h-96">
              <CharacterViewer character={character} interactive={false} />
            </div>
            <div className="flex flex-col gap-3 p-3 sm:flex-row sm:items-end sm:justify-between sm:p-4">
              <div>
                <span className="text-xs font-bold tabular-nums text-accent-blue">0{index + 1}</span>
                <h2 className="font-[family-name:var(--font-archivo-black)] text-lg uppercase leading-tight sm:text-2xl">
                  {character.name}
                </h2>
                <p className="text-xs opacity-60 sm:text-sm">{character.label}</p>
              </div>
              <span className="self-start border-2 border-text-dark px-3 py-1.5 sm:self-auto text-xs font-bold uppercase tracking-widest group-hover:bg-accent-blue group-hover:text-white group-hover:border-accent-blue">
                Pilih
              </span>
            </div>
          </button>
        ))}
      </div>
    </main>
  );
}
