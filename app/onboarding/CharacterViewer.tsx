"use client";

import { useEffect, type CSSProperties } from "react";
import { loadModelViewer } from "../components/PortraitModel";
import type { Character } from "./characters";

type CharacterViewerProps = {
  character: Character;
  interactive: boolean;
};

export const CharacterViewer = ({ character, interactive }: CharacterViewerProps) => {
  useEffect(() => {
    loadModelViewer();
  }, []);

  return (
    <model-viewer
      src={character.src}
      poster={character.poster}
      alt={`Model 3D ${character.name}`}
      camera-controls={interactive || undefined}
      auto-rotate
      auto-rotate-delay={interactive ? 3000 : 0}
      rotation-per-second={interactive ? "20deg" : "35deg"}
      disable-zoom
      disable-pan
      touch-action={interactive ? "none" : "pan-y"}
      interaction-prompt="none"
      camera-orbit="0deg 82deg auto"
      min-camera-orbit="auto 60deg auto"
      max-camera-orbit="auto 100deg auto"
      shadow-intensity={0.6}
      className={`block h-full w-full bg-transparent outline-none ${interactive ? "cursor-grab active:cursor-grabbing" : "pointer-events-none"}`}
      style={{ "--poster-color": "transparent" } as CSSProperties}
    />
  );
};
