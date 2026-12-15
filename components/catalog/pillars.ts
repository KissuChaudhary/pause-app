export const pillars = [
  {
    name: "Park & Return",
    ids: ["workspaces", "developers", "continuity", "focus"],
  },
  { name: "Drop & Fix", ids: ["shelf", "capture", "pdf", "files"] },
  {
    name: "Ask & Control",
    ids: ["commands", "audio", "clipboard", "settings"],
  },
] as const;

export const badges: Record<string, string> = {
  clipboard: "Opt-in",
  pdf: "Optional local pack",
  developers: "Optional agent hooks",
  files: "Optional pack for GIFs",
};
