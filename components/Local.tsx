import {
  AppWindow,
  MessageSquareReply,
  Images,
  Undo2,
  ShieldCheck,
  Eraser,
} from "lucide-react";

const promises = [
  [
    AppWindow,
    "Never closes a window.",
    "Parking a workspace only minimizes its windows. Unsaved work stays exactly where you left it.",
  ],
  [
    MessageSquareReply,
    "Never answers for you.",
    "Agent alerts take you to the request in Codex, Claude Code or Gemini, so you see what you’re approving.",
  ],
  [
    Images,
    "Never touches the original.",
    "Hiding details, compressing, converting and merging all make a copy. A hidden detail is covered, not blurred, so it can’t be recovered.",
  ],
  [
    Undo2,
    "Lets you take it back.",
    "Removing from the Shelf can be undone, and a deleted download goes to the Recycle Bin.",
  ],
  [
    ShieldCheck,
    "Checks before it stops anything.",
    "Dev shows every port a process owns, asks first and checks the process again before stopping it.",
  ],
  [
    Eraser,
    "Cleans up after itself.",
    "Disconnecting an agent or uninstalling removes only the lines Midstep added and keeps a copy of the settings file from before.",
  ],
] as const;

export function Local() {
  return (
    <section className="wrap local" id="careful">
      <h2>
        Built to never
        <br />
        <span>cost you work.</span>
      </h2>
      <div>
        {promises.map(([Icon, title, body]) => (
          <article key={title}>
            <Icon aria-hidden />
            <h3>{title}</h3>
            <p>{body}</p>
          </article>
        ))}
      </div>
      <p className="localNote">
        Files are processed on your PC. No account, no usage telemetry, and
        clipboard history stays off until you turn it on. Switch off what you
        don’t use, and add the PDF or Media Pack only when you need it.
      </p>
    </section>
  );
}
