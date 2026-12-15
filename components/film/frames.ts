export const beats = [
  {
    id: "capture",
    label: "Capture",
    name: "Screenshots",
    title: "Share the receipt. Hide the address.",
    body: "Drag over private details to blur them. Copy the redacted screenshot or pin it above your work. The original stays intact.",
    before: "capture",
    after: "redacted",
    height: 483,
    point: [88, 74],
  },
  {
    id: "pdf",
    label: "PDFs",
    name: "PDF Studio",
    title: "Two PDFs. One attachment.",
    body: "Drop two files on the notch. Reorder, merge and drag the result into an email. The optional PDF Pack runs locally.",
    before: "pdf",
    after: "merged",
    height: 479,
    point: [86, 92],
  },
  {
    id: "audio",
    label: "Audio",
    name: "Media & meetings",
    title: "Am I on mute?",
    body: "Check your mic at a glance. Mute with Ctrl + Alt + M, change headphones or turn down the music without leaving your call.",
    before: "live",
    after: "muted",
    height: 447,
    point: [24, 63],
  },
  {
    id: "commands",
    label: "Colors",
    name: "Color picker",
    title: "That color. Exactly.",
    body: "Pick a pixel anywhere on your screen. Pause gives you its HEX, RGB and HSL values, ready to paste into your design.",
    before: "violet",
    after: "orange",
    height: 457,
    point: [84, 19],
  },
  {
    id: "workspaces",
    label: "Projects",
    name: "Workspaces",
    title: "Right where you left off.",
    body: "Park a group of windows with a note for later. Resume the project when you’re ready and the windows return to their places.",
    before: "projects",
    after: "project",
    height: 447,
    point: [82, 48],
  },
] as const;

export type Beat = (typeof beats)[number];
export const end = beats.length + 0.55;
const clamp = (v: number) => Math.max(0, Math.min(1, v));
function ramp(p: number, a: number, b: number) {
  const t = clamp((p - a) / (b - a));
  return t * t * (3 - 2 * t);
}

// One scroll unit per tool. Dock links land on whole numbers, before the action.
export function frame(position: number) {
  const p = Math.min(end, Math.max(0, position));
  return {
    intro: ramp(p, 0, 0.48),
    silk: ramp(p, 0.07, 0.86),
    collect: ramp(p, 0.06, 0.68),
    trail: ramp(p, 0.18, 0.76),
    dock: ramp(p, 0.52, 0.88),
    displayScale: ramp(p, 0.42, 0.88),
    unfold: ramp(p, 0.72, 0.96),
    progress: clamp((p - 0.75) / (end - 0.75)),
  };
}

export function moment(position: number, index: number) {
  const t = position - index - 1;
  return {
    active: t >= -0.25 && (t < 0.75 || index === beats.length - 1) ? 1 : 0,
    reach: ramp(t, 0, 0.23),
    press: ramp(t, 0.18, 0.24) - ramp(t, 0.24, 0.32),
    action: t >= 0.25 ? 1 : 0,
    pointer: ramp(t, 0, 0.08) - ramp(t, 0.35, 0.48),
  };
}
