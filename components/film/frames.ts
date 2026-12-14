export const beats = [
  [
    "9:41 AM",
    "A client needs an invoice.",
    "You’re halfway through a checkout animation. Your code, browser and design are open. You still need chat.",
  ],
  [
    "Ctrl + Alt + P",
    "Put three windows on hold.",
    "Select the project windows and leave a note for later. They minimize to the taskbar. Chat stays open.",
  ],
  [
    "9:46 AM",
    "Take care of the client.",
    "Open the invoice and the client portal. Your checkout project waits in a little stack at the edge of the screen.",
  ],
  [
    "Ctrl + Alt + R",
    "See what changed.",
    "Pause compares the windows open before and after your interruption. It suggests the invoice and portal. You choose what to put away.",
  ],
  [
    "10:02 AM",
    "Back to checkout.",
    "Confirm once. The two new windows tuck away, your project returns to its layout and your note reminds you what to do next.",
  ],
] as const;

const clamp = (v: number) => Math.max(0, Math.min(1, v));
// All transforms are absolute functions of scroll position, including reverse scrubbing.
export function frame(position: number) {
  const p = clamp(position / 5) * 5;
  function ramp(a: number, b: number) {
    const t = clamp((p - a) / (b - a));
    return t * t * (3 - 2 * t);
  }
  function hold(a: number, b: number, c: number, d: number) {
    return ramp(a, b) * (1 - ramp(c, d));
  }
  const chapter = [1.37, 2.32, 3.18, 4.18].filter((at) => p >= at).length;
  return {
    chapter,
    progress: p / 5,
    intro: ramp(0, 0.49),
    silk: ramp(0.07, 0.91),
    collect: ramp(0.07, 0.8),
    trail: ramp(0.18, 0.91),
    dock: ramp(0.67, 1.22),
    displayScale: ramp(0.55, 1.17),
    launch: ramp(0.78, 1.24),
    launchLate: ramp(0.87, 1.29),
    park: hold(1.96, 2.46, 4.24, 4.63),
    parkLate: hold(2.04, 2.54, 4.3, 4.7),
    invoice: hold(2.39, 2.81, 4.1, 4.56),
    portal: hold(2.56, 2.98, 4.18, 4.63),
    spine: ramp(2.23, 2.54),
    select: hold(1.36, 1.66, 1.98, 2.36),
    review: hold(3.12, 3.5, 4.03, 4.39),
    note: ramp(4.39, 4.68),
    caption: ramp(0.76, 1.06),
    request: hold(0.94, 1.27, 1.96, 2.4),
    documents: hold(2.24, 2.76, 3.04, 3.48),
    clock: hold(3.04, 3.49, 4.05, 4.47),

    wash: hold(1.9, 2.7, 3.12, 3.88),
    finish: ramp(4.07, 4.9),
  };
}
