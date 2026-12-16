import { Mark } from "./Marks";
import { checksums, file, notch, product, version } from "./releaseTarget";

const installQuestion = "How do I check the unsigned download?";
const questions = [
  [
    "Is the whole app free?",
    "Yes. All features are included for personal and work use. No subscription, license key or account. The optional PDF and Media packs are free too.",
  ],
  [
    installQuestion,
    <>
      Midstep is the new name for Pause. Both downloads are unsigned, so Windows
      may show an unknown publisher warning. Compare the file’s SHA-256
      hash with the <a href={checksums}>release checksums</a> before opening it.
      Updating? Quit Pause or Midstep from the tray first.
      On Windows 11 x64, run {file} to install per-user or extract the ZIP and
      open {product}.exe. In Settings → System, look for {product} {version} ·
      Notch {notch}.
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
    "Yes. Choose Keep for later on a workspace to save a next step, even without attachments. Find it in Workspaces under Saved for later. After a Windows restart, History also lets you review a previous session and choose what to reopen. Save your documents first. Midstep can’t recover unsaved edits or running processes.",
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
