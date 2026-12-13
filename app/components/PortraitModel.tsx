"use client";

import { useEffect, useRef, type CSSProperties, type DetailedHTMLProps, type HTMLAttributes } from "react";

type ModelViewerAttributes = DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> & {
  src: string;
  alt: string;
  poster?: string;
  loading?: "auto" | "lazy" | "eager";
  reveal?: "auto" | "manual";
  "camera-controls"?: boolean;
  "auto-rotate"?: boolean;
  "auto-rotate-delay"?: number;
  "rotation-per-second"?: string;
  "disable-zoom"?: boolean;
  "disable-pan"?: boolean;
  "touch-action"?: "pan-y" | "pan-x" | "none";
  "interaction-prompt"?: "auto" | "none";
  "camera-orbit"?: string;
  "min-camera-orbit"?: string;
  "max-camera-orbit"?: string;
  "shadow-intensity"?: number;
  "shadow-softness"?: number;
  exposure?: number;
};

declare module "react" {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace JSX {
    interface IntrinsicElements {
      "model-viewer": ModelViewerAttributes;
    }
  }
}

type ModelViewerGlobalConfig = { dracoDecoderLocation?: string };

// The Draco decoder is self-hosted in /public/draco so the model never depends on Google's CDN.
export const loadModelViewer = () => {
  const globalScope = self as typeof self & { ModelViewerElement?: ModelViewerGlobalConfig };
  globalScope.ModelViewerElement = { ...globalScope.ModelViewerElement, dracoDecoderLocation: "/draco/" };
  return import("@google/model-viewer");
};

export const PortraitModel = () => {
  const viewerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    loadModelViewer();
  }, []);

  useEffect(() => {
    const viewer = viewerRef.current;
    if (!viewer) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      viewer.removeAttribute("auto-rotate");
    }

    // Spin on its own until the visitor grabs it, then leave it where they put it.
    const stopAutoRotate = (event: Event) => {
      const { source } = (event as CustomEvent<{ source: string }>).detail;
      if (source !== "user-interaction") return;
      viewer.removeAttribute("auto-rotate");
      viewer.removeEventListener("camera-change", stopAutoRotate);
    };
    viewer.addEventListener("camera-change", stopAutoRotate);
    return () => viewer.removeEventListener("camera-change", stopAutoRotate);
  }, []);

  return (
    <model-viewer
      ref={viewerRef}
      src="/models/ikhwan-guardian.glb"
      poster="/models/ikhwan-guardian-poster.webp"
      alt="Model 3D Ikhwan sebagai Guardian of the Golden Mask. Seret untuk pusing 360 darjah."
      loading="lazy"
      camera-controls
      auto-rotate
      auto-rotate-delay={2500}
      rotation-per-second="20deg"
      disable-zoom
      disable-pan
      touch-action="pan-y"
      interaction-prompt="none"
      camera-orbit="0deg 82deg auto"
      min-camera-orbit="auto 60deg auto"
      max-camera-orbit="auto 100deg auto"
      shadow-intensity={0.6}
      shadow-softness={1}
      className="block h-full w-full cursor-grab bg-transparent outline-none active:cursor-grabbing"
      style={{ "--poster-color": "transparent" } as CSSProperties}
    />
  );
};
