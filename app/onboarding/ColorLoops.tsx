"use client";

import { useEffect, useRef } from "react";

// Our own take on "colour loops": soft rings breathing out from behind the figure.
// Canvas is drawn at half resolution and blurred by CSS, so it stays cheap.
const RINGS = 7;
const SPEED = 0.06; // ring cycles per second
const COLORS = ["#ffb300", "#fff3b0", "#ff8a3d", "#ffe066"];

export const ColorLoops = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;

    const resize = () => {
      canvas.width = Math.round(canvas.clientWidth * 0.5);
      canvas.height = Math.round(canvas.clientHeight * 0.5);
    };

    const draw = (time: number) => {
      const { width, height } = canvas;
      const cx = width / 2;
      const cy = height * 0.86;
      const maxR = Math.hypot(Math.max(cx, width - cx), cy) * 1.05;
      const band = maxR / RINGS;

      ctx.fillStyle = "#ffd23f";
      ctx.fillRect(0, 0, width, height);

      const phase = (time / 1000) * SPEED;
      // Outermost first so the newer rings sit on top.
      for (let i = RINGS; i >= 0; i--) {
        const progress = (i / RINGS + phase) % 1;
        const radius = progress * maxR;
        ctx.globalAlpha = 0.85 * (1 - progress) ** 0.6;
        ctx.strokeStyle = COLORS[(i + Math.floor(phase * RINGS)) % COLORS.length];
        ctx.lineWidth = band * 0.85;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };

    const loop = (time: number) => {
      if (!document.hidden) draw(time);
      frame = requestAnimationFrame(loop);
    };

    resize();
    window.addEventListener("resize", resize);
    if (still) draw(0);
    else frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 h-full w-full [filter:blur(14px)] scale-110"
    />
  );
};
