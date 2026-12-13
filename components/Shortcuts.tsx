"use client";
import { useState } from "react";
const bindings = [
  [
    "P",
    "Pause a group",
    "Untick any windows you need, add a note if you like, and hit Enter.",
  ],
  [
    "R",
    "Return to work",
    "Review windows that appeared during the interruption. Confirm to park them, or choose Resume only.",
  ],
  [
    "D",
    "Browse parked projects",
    "Resume a group, change a note, set a reminder or remove a card without closing its windows.",
  ],
  [
    "Shift R",
    "Bring back all",
    "Restore every available parked window while Pause is running. The tray offers the same command.",
  ],
];
export function Shortcuts() {
  const [index, set] = useState(0);
  return (
    <div className="shortcut">
      <div className="keyDemo">
        <div className="keys" key={index}>
          {["Ctrl", "Alt", ...bindings[index][0].split(" ")].map((k) => (
            <kbd key={k}>{k}</kbd>
          ))}
        </div>
      </div>
      <div>
        <div className="switcher">
          {bindings.map(([key, title], i) => (
            <button
              key={key}
              aria-pressed={index === i}
              onClick={() => set(i)}
              aria-label={title}
            >
              {key === "Shift R" ? "All" : key}
            </button>
          ))}
        </div>
        <div key={index} className="shortcutCopy" aria-live="polite">
          <h3>{bindings[index][1]}</h3>
          <p>{bindings[index][2]}</p>
        </div>
      </div>
    </div>
  );
}
