import { useEffect, type RefObject } from "react";

// Moves every [data-speed] element inside the container as the container scrolls.
// speed 0 = scrolls normally, 0.3 = lags behind, -0.2 = runs ahead.
// Plain [data-speed] layers are first-screen layers and start where the layout put them.
// [data-settle] elements also straighten and fade in while they enter the viewport.
export const useParallax = (containerRef: RefObject<HTMLElement | null>) => {
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const layers = Array.from(container.querySelectorAll<HTMLElement>("[data-speed]"));
    let frame = 0;

    const update = () => {
      frame = 0;
      const viewport = container.clientHeight;
      for (const layer of layers) {
        const speed = Number(layer.dataset.speed);
        const rect = layer.parentElement?.getBoundingClientRect();
        if (!rect) continue;
        const fromCentre = rect.top + rect.height / 2 - viewport / 2;
        const shift = fromCentre * speed;
        const settle = layer.dataset.settle;
        if (settle === undefined) {
          // First-screen layers: start in place, drift by how far the page has scrolled.
          layer.style.transform = `translate3d(0, ${container.scrollTop * speed}px, 0)`;
          continue;
        }
        // 0 while below the fold, 1 once the slot is in the lower two-thirds of the screen.
        const progress = Math.min(1, Math.max(0, (viewport - rect.top) / (viewport * 0.6)));
        const tilt = Number(settle);
        layer.style.transform = `translate3d(0, ${shift + (1 - progress) * 120}px, 0) rotate(${tilt * (2 - progress)}deg)`;
        layer.style.opacity = String(progress);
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
