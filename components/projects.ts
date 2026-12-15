export const projects = [
  {
    title: "Product launch",
    task: "checkout",
    note: "Finish the checkout animation",
    interruption: "A client needs an invoice",
    detail: "The invoice and portal open. Your project waits in the notch.",
    apps: [
      "VS Code",
      "Chrome",
      "Figma",
      "Chat",
      "Invoice.pdf",
      "Client portal",
    ],
    icons: [0, 1, 2, 3, 4, 5],
  },
  {
    title: "Logo design",
    task: "logo design",
    note: "Try the narrower wordmark",
    interruption: "A rush edit lands",
    detail:
      "The poster and proof open. Leave the proof open if you need feedback.",
    apps: ["Logo", "Mood board", "Mockups", "Brief", "Poster", "Proof.pdf"],
    icons: [2, 1, 6, 8, 2, 4],
  },
  {
    title: "Research",
    task: "research",
    note: "Check the sample size in table 3",
    interruption: "Your meeting starts",
    detail:
      "A video call and meeting notes open. Try Resume only to keep them both.",
    apps: ["Paper A", "Paper B", "Draft", "Calendar", "Video call", "Notes"],
    icons: [4, 4, 8, 9, 10, 8],
  },
];
export type Project = (typeof projects)[number];
