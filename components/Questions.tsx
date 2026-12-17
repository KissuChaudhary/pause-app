import Link from "next/link";
import { Mark } from "./Marks";
import { file, product, sha256, version } from "./releaseTarget";

const installQuestion = "How do I check the unsigned download?";
const questions = [
  [
    "Is the whole app free?",
    <>
      Yes. Every feature is included for personal and work use. No subscription,
      license key or account. Both optional tool packs are free. Not sure where
      to begin? <Link href="/whats-new">Try Midstep</Link> with a short
      walkthrough.
    </>,
  ],
  [
    installQuestion,
    <>
      The Download button saves {file} straight from Midstep’s official GitHub
      release. The installer is unsigned, so Windows SmartScreen may say the
      publisher is unknown. Choose More info, check that the file name matches,
      then Run anyway. Keep Windows protection switched on. To compare your copy
      with the published one, run <code>Get-FileHash .\{file}</code> in
      PowerShell from the folder you saved it to. The result should be{" "}
      <code className="digest">{sha256}</code>. A matching hash shows the file
      wasn’t altered on the way. It doesn’t certify that software is safe.{" "}
      {product} {version} installs per user on Windows 11 x64. Settings → System
      shows the installed version.
    </>,
  ],
  [
    "Where do I start?",
    "Hover at the top of your screen for a peek. Click to keep the notch open, or pull down and release over a tool. Drag a file there to see what you can do with it. Ctrl + Alt + K opens Command Studio.",
  ],
  [
    "Does Midstep upload my files?",
    "Your files, screenshots and notes stay on your PC. Text recognition, image tools and PDF processing run locally. Clipboard history is optional. Checking for updates or downloading a tool pack needs an internet connection. Connected coding tools use their own services.",
  ],
  [
    "What does Midstep do to my windows?",
    "Midstep minimizes windows without closing them. Press Ctrl + Alt + P to choose which ones. Right-click your chat or call window to keep it open just this time, until it closes, or every time you pause.",
  ],
  [
    "Can I get my windows back?",
    "Yes. Resume a group alongside your current work, or click its thumbnail to bring back one window. Switch lets you park the interruption first. Press Ctrl + Alt + Shift + R to restore all available groups.",
  ],
  [
    "Will it remember a project after a restart?",
    "Yes. Choose Keep for later on a workspace to save a next step, even without attachments. Find it in Workspaces under Saved for later. After a Windows restart, History also lets you review a previous session and choose what to reopen. Saved locations point to files on your PC. Keep a separate copy of important files and save your documents first. Midstep can’t recover unsaved edits or running processes.",
  ],
  [
    "Which coding agents can I connect?",
    <>
      Open Settings → Agents, choose Connect beside Antigravity App, Claude Code
      (local sessions), Codex or Gemini CLI, then Allow alerts. You don’t edit
      any config files. Codex may ask you to approve the hooks inside Codex, and
      a new session may be needed before the first alert. Midstep never answers
      for you: Return takes you to the request so you can see what you’re
      approving. Before its first change to a tool’s settings file, Midstep
      saves an untouched copy beside it, ending in <code>.before-midstep</code>.
      Turn on the optional Dev tab in Settings → Behavior to see
      requests grouped by project.{" "}
      <Link href="/features#developers">See what each alert means.</Link>
    </>,
  ],
  [
    "Can I change how the notch looks?",
    "Choose a top notch or a floating Island, set its size, theme and accent, and switch between Glide and reduced motion. You can also turn off hover or hide Midstep in fullscreen.",
  ],
] as const;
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
          Good <br /> questions<span>.</span>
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
            id={q === installQuestion ? "install" : undefined}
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
