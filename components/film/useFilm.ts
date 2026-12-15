"use client";
import { useEffect, useRef } from "react";
import { end, frame, moment } from "./frames";

function apply(node: HTMLElement, values: Record<string, number>) {
  for (const [key, value] of Object.entries(values)) {
    const name = "--" + key;
    const css = value.toFixed(5);
    if (node.style.getPropertyValue(name) !== css)
      node.style.setProperty(name, css);
  }
}

export function useFilm() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const reel = ref.current;
    if (!reel) return;
    const intro = reel.querySelector<HTMLElement>(".opening")!;
    const stage = reel.querySelector<HTMLElement>(".pin")!;
    const scenes = Array.from(stage.querySelectorAll<HTMLElement>(".chapter"));
    let tick = 0,
      previous = -1;
    function render() {
      tick = 0;
      if (!reel) return;
      const { top, height } = reel.getBoundingClientRect();
      const distance = height - stage.offsetHeight;
      const pinned = stage.offsetHeight > 0 && distance > 1;
      const p = pinned
        ? Math.max(0, Math.min(end, (-top * end) / distance))
        : 0;
      const position = pinned ? p : -2;
      if (previous === position) return;
      previous = position;
      const values = frame(p);
      apply(stage, values);
      const hiddenIntro = values.intro >= 0.95;
      if (intro.inert !== hiddenIntro) intro.inert = hiddenIntro;
      if (!hiddenIntro && stage.dataset.tool) delete stage.dataset.tool;
      scenes.forEach((scene, index) => {
        const { active, ...values } = moment(p, index);
        scene.toggleAttribute("data-current", !pinned || !!active);
        if (!pinned || !active) return;
        apply(scene, values);
        if (stage.dataset.tool !== scene.dataset.tool)
          stage.dataset.tool = scene.dataset.tool;
      });
    }
    function request() {
      if (!tick) tick = window.requestAnimationFrame(render);
    }
    render();
    const observer = window.ResizeObserver
      ? new window.ResizeObserver(request)
      : null;
    observer?.observe(stage);
    observer?.observe(reel);
    window.addEventListener("resize", request);
    window.addEventListener("scroll", request, { passive: true });
    return () => {
      if (tick) window.cancelAnimationFrame(tick);
      observer?.disconnect();
      window.removeEventListener("resize", request);
      window.removeEventListener("scroll", request);
    };
  }, []);
  return ref;
}
