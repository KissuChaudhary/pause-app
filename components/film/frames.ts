export const tools = {
  workspaces: {
    id: "workspaces",
    label: "Workspaces",
    name: "Workspaces",
    title: "Three interruptions deep?",
    body: "Quick pause sets your work aside in one click. Switch back through interruptions in reverse order, or use Resume to bring a project back alongside your current work. Need just one window? Pick it from the thumbnail.",
    before: "workspace-home",
    after: "workspace-inspect",
    height: 447,
    point: [18, 49],
  },
  switch: {
    id: "switch",
    label: "Switch back",
    name: "Switch back",
    title: "Switch without losing your place.",
    body: "Ctrl + Alt + R suggests the windows that opened since you paused. Leave yourself a next step and a reminder, then switch. Only the windows you select are minimized. Everything else stays open.",
    before: "workspace-switch",
    after: "workspace-switch",
    height: 607,
    more: "workspaces",
  },
  developers: {
    id: "developers",
    label: "Agents & Commands",
    name: "Coding agents",
    title: "Let the terminal call you back.",
    body: "Connect Antigravity, Claude Code, Codex or Gemini CLI in Settings → Agents. See when a project needs you or the main task finishes. Midstep never answers for you. Return takes you to the request so you can see what you’re approving.",
    before: "agents-connect",
    after: "agents-waiting",
    height: 447,
  },
  pdf: {
    id: "pdf",
    label: "Drop & PDFs",
    name: "PDF Studio",
    title: "Two PDFs. One attachment.",
    body: "Drop files on the notch, drag them into order and merge. Pull the result straight into your email. Merging runs on your PC with the optional PDF Pack.",
    before: "pdf",
    after: "merged",
    height: 479,
    point: [86, 92],
  },
  capture: {
    id: "capture",
    label: "Screenshots",
    name: "Screenshots",
    title: "Share the receipt. Hide the address.",
    body: "Drag over private details to cover them with a solid mosaic that can’t be reversed. Copy text with local OCR or pin the shot above your work. The original stays untouched.",
    before: "capture",
    after: "redacted",
    height: 483,
    point: [88, 74],
  },
  audio: {
    id: "audio",
    label: "Calls & Mic",
    name: "Audio",
    title: "Am I on mute?",
    body: "See which app is using your mic or camera when Windows reports it. Mute with Ctrl + Alt + M, switch headphones or scroll over the notch to adjust volume.",
    before: "live",
    after: "muted",
    height: 447,
    point: [24, 65],
  },
  commands: {
    id: "commands",
    label: "Colors",
    name: "Color picker",
    title: "That color. Exactly.",
    body: "Pick a pixel anywhere on screen and copy its HEX, RGB or HSL value. Turn on local clipboard history to keep swatches, images and text close by.",
    before: "violet",
    after: "orange",
    height: 457,
    point: [84, 19],
  },
} as const;
export type Beat = (typeof tools)[keyof typeof tools];
export const dock = [
  tools.workspaces,
  tools.pdf,
  tools.capture,
  tools.audio,
  tools.developers,
];

function ramp(p: number, a: number, b: number) {
  const t = Math.min(1, Math.max(0, (p - a) / (b - a)));
  return t * t * (3 - 2 * t);
}
export function frame(p: number) {
  return {
    silk: ramp(p, 0, 0.84),
    collect: ramp(p, 0.05, 0.61),
    trail: ramp(p, 0.15, 0.68),
    dock: ramp(p, 0.27, 0.59),
  };
}
// The top of each card moves from the bottom edge to the top of the viewport.
export function moment(p: number) {
  return {
    unfold: ramp(p, 0.03, 0.31),
    reach: ramp(p, 0.24, 0.45),
    press: ramp(p, 0.41, 0.46) - ramp(p, 0.46, 0.53),
    action: p >= 0.46 ? 1 : 0,
    pointer: ramp(p, 0.24, 0.32) - ramp(p, 0.51, 0.61),
  };
}
