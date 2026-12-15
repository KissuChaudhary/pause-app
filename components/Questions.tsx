import { Mark } from "./Marks";
const questions = [
  [
    "Is the whole app free?",
    "Yes. All features are included for personal and work use. No subscription, license key or account. The optional PDF and Media packs are free too.",
  ],
  [
    "How do I install Pause?",
    "On Windows 11 x64, run Pause-0.1-Setup.exe to install per-user or extract the portable ZIP and open Pause.exe. Both are unsigned. Check the SHA-256 checksum on the release page before running. Updating? Quit Pause from the tray first.",
  ],
  [
    "Where do I start?",
    "Move to the top of your screen to open the notch. Drag a file there to see what you can do with it, or press Ctrl + Alt + K to find a tool. Ctrl + Alt + P parks a project.",
  ],
  [
    "Does Pause upload my files?",
    "Your files, screenshots and notes stay on your PC. Text recognition, image tools and PDF processing run locally. Clipboard history is optional. Downloading a tool pack needs an internet connection.",
  ],
  [
    "What does Pause do to my windows?",
    "It minimizes the windows you choose. They stay on the taskbar. When you switch back, Pause suggests newly visible windows to park. You decide what stays open.",
  ],
  [
    "Can I get my windows back?",
    "Yes. Resume a project, open an individual window from the taskbar or choose Bring back all in the tray. Undo reverses the last supported action. Save your edits as usual.",
  ],
  [
    "Will it remember a project after a restart?",
    "Save a checkpoint for files, folders, links and a next step. Session snapshots also let you review apps and locations to reopen after a Windows restart. Neither can recover unsaved edits or running processes.",
  ],
  [
    "Can I change how the notch looks?",
    "Choose a top notch or a floating Island, set its size, theme and accent, and switch between Glide and reduced motion. You can also turn off hover or hide Pause in fullscreen.",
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
