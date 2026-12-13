"use client";

import { useState } from "react";

const COLUMNS = 8;

// Ink columns that cover the page, then lift away left to right like stairs (~1.2s).
export const StairsPreloader = () => {
  const [done, setDone] = useState(false);
  if (done) return null;

  return (
    <div aria-hidden className="stairs pointer-events-none fixed inset-0 z-[60] flex">
      {Array.from({ length: COLUMNS }, (_, index) => (
        <span
          key={index}
          className="stairs-col h-full flex-1 bg-text-dark"
          style={{ animationDelay: `${0.35 + index * 0.06}s` }}
          onAnimationEnd={index === COLUMNS - 1 ? () => setDone(true) : undefined}
        />
      ))}
      <span className="stairs-mark absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-[family-name:var(--font-archivo-black)] text-4xl text-[#ffd23f] sm:text-6xl">
        ikhwan.
      </span>
    </div>
  );
};
