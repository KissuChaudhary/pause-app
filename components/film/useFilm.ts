"use client";
import { useEffect, useRef } from "react";
import { frame } from "./frames";

export function useFilm() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const reel = ref.current;
    if (!reel || !window.matchMedia) return;
    const still = window.matchMedia(
      "(prefers-reduced-motion: reduce), (max-height: 590px)",
    );
    const intro = reel.querySelector<HTMLElement>(".opening")!;
    const stage = reel.querySelector<HTMLElement>(".pin")!;
    let tick = 0,
      previous = -1;
    const applied = new Map<string, number>();
    function render() {
      tick = 0;
      if (!reel) return;
      const { top, height } = reel.getBoundingClientRect();
      const p = still.matches
        ? 0
        : Math.max(
            0,
            Math.min(5, (-top * 5) / Math.max(1, height - stage.offsetHeight)),
          );
      if (previous === p) return;
      previous = p;
      const values = frame(p);
      for (const [name, value] of Object.entries(values)) {
        if (applied.get(name) === value) continue;
        applied.set(name, value);
        stage.style.setProperty("--" + name, value.toFixed(5));
      }
      const returned = String(values.note > 0.5);
      if (stage.dataset.returned !== returned)
        stage.dataset.returned = returned;
      const hidden = values.intro >= 0.95;
      if (intro.inert !== hidden) intro.inert = hidden;
    }
    function request() {
      if (!tick) tick = window.requestAnimationFrame(render);
    }

    render();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    still.addEventListener("change", request);
    return () => {
      if (tick) window.cancelAnimationFrame(tick);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      still.removeEventListener("change", request);
    };
  }, []);
  return ref;
}
