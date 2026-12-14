import { Mark } from "./Marks";
const questions = [
  [
    "Is the whole app free?",
    "Yes. All features are included. No account, subscription or license key. You can use Pause for personal projects or work.",
  ],
  [
    "How do I install Pause?",
    "On Windows 11 x64, run Pause-0.8.0-Setup.exe to install per-user without an administrator prompt (or use the portable ZIP). The installer is unsigned, so Windows SmartScreen may show a publisher warning—choose More info, then Run anyway. Press Ctrl + Alt + P to start. For updates, quit Pause from the tray before running the new installer.",
  ],
  [
    "How does Pause know what changed?",
    "It compares open windows when you pause and when you return. A window you restore from the taskbar can count as new. A new tab inside an existing window won’t. You get the final say.",
  ],
  [
    "Can I still use my taskbar?",
    "Yes. Bring a window back yourself and it leaves the parked group. If Pause quits, your apps stay on the taskbar. Reopen Pause in the same Windows session to recover surviving groups.",
  ],
  [
    "What if I paused the wrong thing?",
    "Choose Undo in the tray to reverse the last supported action. Bring back all restores every available group. Removing a card leaves its apps running.",
  ],
  [
    "Can I hide the stack?",
    "Yes. Use shortcuts alone or put the stack on either edge. Choose Frost, Black, Light or Graphite and pick an accent colour.",
  ],
  [
    "Is it recording my screen?",
    "No. Pause draws the miniatures from app icons and window positions. Your notes, settings and window details stay on your PC.",
  ],
  [
    "Will my build keep running?",
    "Pause only minimizes windows. Each app decides what runs in the background. Save your work as usual. Pause can’t recover unsaved edits, closed windows or exact Snap groups.",
  ],
];
export function Questions() {
  return (
    <section
      id="answers"
      aria-label="Frequently asked questions"
      className="conversation wrap"
    >
      <div className="questionTitle">
        <div className="talkArt" aria-hidden="true">
          <div className="bubbleArt" />
          <div className="replyArt">
            <i />
            <i />
            <i />
          </div>
        </div>
        <h2>
          Good
          <br /> questions<span>.</span>
        </h2>
        <div className="threadProgress" aria-hidden="true">
          <div />
        </div>
      </div>
      <dl>
        {questions.map(([q, a]) => (
          <div
            className="exchange"
            key={q}
            id={q === "How do I install Pause?" ? "install" : undefined}
          >
            <dt>{q}</dt>
            <dd>
              <span className="avatar">
                <Mark />
              </span>
              <span>{a}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
