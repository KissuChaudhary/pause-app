"use client";
import { useEffect, useRef } from "react";
import { frame, moment } from "./frames";

function apply(node: HTMLElement, values: Record<string, number>) {
  for (const [key, value] of Object.entries(values)) {
    const name = "--" + key;
    const css = value.toFixed(4);
    if (node.style.getPropertyValue(name) !== css)
      node.style.setProperty(name, css);
  }
}

export function useFilm() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const reel = ref.current;
    if (!reel || !window.matchMedia) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const scenes = Array.from(
      document.querySelectorAll<HTMLElement>("[data-film]"),
    );
    let tick = 0;
    function render() {
      tick = 0;
      if (!reel) return;
      const height = window.innerHeight;
      const top = reel.getBoundingClientRect().top;
      const positions = scenes.map(
        (el) => 1 - el.getBoundingClientRect().top / height,
      );
      apply(reel, frame(still.matches ? 0 : -top / height));
      scenes.forEach((node, i) =>
        apply(node, moment(still.matches ? 1 : positions[i])),
      );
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
