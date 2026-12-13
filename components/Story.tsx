"use client";

import { Code2, PenTool, BookOpen } from "lucide-react";

const situations = [
  {
    label: "Coding",
    icon: Code2,
    title: "You’re fixing checkout.",
    event: "A client calls.",
    steps: [
      [
        "Save your place",
        "Select VS Code, Figma and the store preview. Leave chat open. Add a note to finish the checkout animation.",
      ],
      [
        "Take the call",
        "The three windows minimize together. You open an invoice and the client portal. The build can keep running.",
      ],
      [
        "Get back to checkout",
        "Pause suggests putting away the invoice and portal. Confirm once. Your three windows return with your note. Chat stays open.",
      ],
    ],
  },
  {
    label: "Design",
    icon: PenTool,
    title: "You’re refining a logo.",
    event: "A rush edit lands.",
    steps: [
      [
        "Keep the brief handy",
        "Pause the logo file, mood board and mockup folder. Leave your shared brief open. Write “Try the narrower wordmark.”",
      ],
      [
        "Make the quick edit",
        "Open a separate window for the poster and another for the proof. Send the revision while the logo project waits.",
      ],
      [
        "Return to the logo",
        "Pause suggests both new windows. Untick the proof if you’re waiting for feedback. Your logo, mockups and note come back together.",
      ],
    ],
  },
  {
    label: "Research",
    icon: BookOpen,
    title: "You’re comparing papers.",
    event: "It’s meeting time.",
    steps: [
      [
        "Mark the question",
        "Select your two PDF windows and the draft. Leave your calendar alone. Jot down “Check the sample size in table 3.”",
      ],
      [
        "Join the meeting",
        "Open the video call and meeting notes in separate windows. Your papers stay available on the taskbar.",
      ],
      [
        "Keep the notes beside you",
        "Choose Resume only. The papers and draft return alongside the meeting notes. Your question is there when you sit down to write.",
      ],
    ],
  },
];
export function Story({
  index,
  set,
}: {
  index: number;
  set: (index: number) => void;
}) {
  const scene = situations[index];
  return (
    <section id="story" className="wrap walkthrough">
      <div
        className="situations"
        role="group"
        aria-label="Choose a real-world example"
      >
        {situations.map(({ label, icon: Icon }, i) => (
          <button key={label} aria-pressed={index === i} onClick={() => set(i)}>
            <Icon size={16} />
            {label}
          </button>
        ))}
      </div>
      <div className="example" key={index} aria-live="polite">
        <h2>
          {scene.title} <em>{scene.event}</em>
        </h2>
        <div className="events">
          {scene.steps.map(([title, body], i) => (
            <article key={title}>
              <div className="eventLine">
                <span>0{i + 1}</span>
                {i !== 1 && <small>Ctrl + Alt + {i === 0 ? "P" : "R"}</small>}
              </div>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
