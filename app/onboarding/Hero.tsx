import type { Character } from "./characters";

type HeroProps = {
  character: Character & { hero: NonNullable<Character["hero"]> };
  onBack: () => void;
};

// The video is green-screen footage keyed onto pure white offline (ffmpeg), so it needs
// no alpha channel and plays everywhere, iOS Safari included. multiply blend hides the
// faint off-white that H.264 compression leaves around the edges.
export const Hero = ({ character, onBack }: HeroProps) => {
  const [first, ...rest] = character.hero.title.split(" ");

  return (
    <main className="relative flex min-h-dvh flex-col overflow-hidden bg-white text-text-dark">
      <header className="z-10 flex items-center justify-between px-5 py-4 sm:px-10 sm:py-6">
        <span className="text-xs font-bold uppercase tracking-[0.2em]">Ikhwan Nazri</span>
        <button
          onClick={onBack}
          className="border-2 border-text-dark px-4 py-2 text-xs font-bold uppercase tracking-widest transition-transform hover:bg-text-dark hover:text-white active:scale-95"
        >
          Tukar karakter
        </button>
      </header>

      <section className="flex min-h-0 flex-1 flex-col md:flex-row md:items-center">
        <div className="z-10 min-w-0 px-5 pt-6 sm:px-10 md:flex-1 md:pt-0">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent-blue">{character.name} dipilih</p>
          <h1 className="mt-3 font-[family-name:var(--font-archivo-black)] text-[10.5vw] md:text-[6.4vw] uppercase leading-[0.85]">
            {first}
            <br />
            <span className="text-accent-blue">{rest.join(" ")}</span>
          </h1>
        </div>
        <video
          src={character.hero.video}
          poster={character.hero.poster}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-label={`Video ${character.hero.title}`}
          className="mx-auto mt-auto h-[62dvh] w-auto max-w-full object-contain mix-blend-multiply md:mt-0 md:mr-10 md:h-[85dvh] md:self-end"
        />
      </section>
    </main>
  );
};
