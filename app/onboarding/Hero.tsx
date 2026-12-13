import type { Character, VideoHero } from "./characters";

type HeroProps = {
  character: Character & { hero: VideoHero };
  onBack: () => void;
};

// The video is green-screen footage keyed onto pure white offline (ffmpeg), so it needs no
// alpha channel and plays everywhere, iOS Safari included. mix-blend multiply lets the
// giant title show through the white, so the figure stands in front of the words.
export const Hero = ({ character, onBack }: HeroProps) => {
  const words = character.hero.title.split(" ");

  return (
    <main className="relative h-dvh overflow-hidden bg-white text-text-dark">
      <header className="absolute inset-x-0 top-0 z-30 flex items-center justify-between p-4 sm:p-6">
        <span className="glass squircle px-4 py-2 text-sm font-bold">Ikhwan Nazri</span>
        <button onClick={onBack} className="glass squircle press px-4 py-2 text-sm font-semibold">
          Tukar watak
        </button>
      </header>

      <h1
        aria-label={character.hero.title}
        className="absolute inset-x-0 top-[37dvh] z-0 text-center font-[family-name:var(--font-archivo-black)] uppercase leading-[0.8] tracking-[-0.04em] text-[#c9d2ff] sm:top-[10dvh]"
      >
        {words.map((word) => (
          <span key={word} className="block text-[12vw] sm:text-[11.5vw]">
            {word}
          </span>
        ))}
      </h1>

      <video
        src={character.hero.video}
        poster={character.hero.poster}
        autoPlay
        muted
        playsInline
        preload="auto"
        aria-hidden
        className="absolute bottom-0 left-1/2 z-10 aspect-video w-[170vw] max-w-none -translate-x-1/2 object-contain mix-blend-multiply sm:w-[min(100vw,calc(100dvh*16/9*0.92))]"
      />
    </main>
  );
};
