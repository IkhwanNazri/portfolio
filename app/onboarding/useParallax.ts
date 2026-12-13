import { useEffect, type RefObject } from "react";

// Scroll effects for the studio hero (the container is the scroller).
// [data-speed]: drifts by scrollTop * speed (0.3 lags behind, -0.2 runs ahead).
// [data-reveal="n"]: hidden at the top; pops up, tilts and settles as scroll progress
// passes its turn (n = order). Progress is 0 at the top, 1 at the end of the scroll track.
export const useParallax = (containerRef: RefObject<HTMLElement | null>) => {
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const drifters = Array.from(container.querySelectorAll<HTMLElement>("[data-speed]"));
    const reveals = Array.from(container.querySelectorAll<HTMLElement>("[data-reveal]"));
    let frame = 0;

    const update = () => {
      frame = 0;
      const scrolled = container.scrollTop;
      const track = Math.max(1, container.scrollHeight - container.clientHeight);
      const progress = scrolled / track;

      for (const layer of drifters) {
        layer.style.translate = `0 ${scrolled * Number(layer.dataset.speed) * 0.3}px`;
      }
      for (const card of reveals) {
        const order = Number(card.dataset.reveal);
        // Each card gets its own window of the scroll, slightly staggered.
        const local = Math.min(1, Math.max(0, (progress - 0.05 - order * 0.1) / 0.35));
        const eased = 1 - Math.pow(1 - local, 3);
        card.style.translate = `0 ${(1 - eased) * 140}%`;
        card.style.rotate = `${Number(card.dataset.tilt) * (2 - eased)}deg`;
        card.style.opacity = String(Math.min(1, local * 3));
      }
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    container.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      container.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [containerRef]);
};
