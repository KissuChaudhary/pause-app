const questions = [
  [
    "Can I try it today?",
    "The browser demo is open to everyone. The Windows build is in private testing for Windows 11 x64. The preview button shows the current availability.",
  ],
  [
    "How does Pause know which windows to suggest?",
    "When you park a project, Pause remembers which eligible windows were open on this desktop. When you return, it compares that list with the windows open now. A window you brought back from the taskbar can count as new. Check the selection before switching.",
  ],
  [
    "Why use Pause if Windows has virtual desktops?",
    "Virtual desktops are great when you already know how you want to divide your work. Pause is for the interruption you didn’t plan. Select windows where they are, leave shared apps open and review what appeared while you were away. There’s no need to set up another desktop.",
  ],
  [
    "How is this different from Ctrl + Alt + Tab?",
    "The Windows switcher lets you pick an open window. Pause brings back a group, its positions and your next step. It can also put the interruption aside in the same operation.",
  ],
  [
    "What’s the difference between Resume and Switch?",
    "Resume brings one group back and keeps your current windows open. Switch lets you review what to put aside first. Bring back all restores every available group. Undo reverses the last supported action.",
  ],
  [
    "Can I get my work back if Pause quits?",
    "Your apps stay on the Windows taskbar. Restore them there, or restart Pause in the same Windows session to recover supported windows. Ctrl + Alt + Shift + R brings all parked windows back while Pause is running. Always save your work normally.",
  ],
  [
    "Does it save browser tabs or survive a reboot?",
    "Pause works with live windows. A new tab inside an existing window is invisible to it. A saved checkpoint can reopen approved folders, saved files in VS Code and web links after a restart. It can’t recreate closed tabs, unsaved edits or running processes.",
  ],
  [
    "What stays on my computer?",
    "The Windows app keeps settings, notes, window identifiers and attached locations in local files. It draws miniatures from icons and window positions. No screen recording, cloud account or activity timeline. Avoid putting tokens or sensitive links into notes.",
  ],
  [
    "Which devices can run Pause?",
    "The private preview supports Windows 11 on x64 processors. Windows can limit focus changes, elevated windows and exact Snap layouts. Some applications slow down when minimized.",
  ],
];

import { Plus, ShieldCheck, Undo2, PanelRightClose } from "lucide-react";
import { Release } from "./Release";
import { Windows } from "./Marks";
import { Shortcuts } from "./Shortcuts";

const methods = [
  [
    "Ctrl + Alt + Tab",
    "Find one window",
    "Pick a single Chrome window from the switcher. Your invoice and portal are still there, and you’ll need to find your other project windows too.",
  ],
  [
    "Virtual desktops",
    "Separate routines",
    "Great when each project already has its own desktop. If a call takes you by surprise, you can also start a new desktop and move the windows you need.",
  ],
  [
    "Pause",
    "Return to a task",
    "Stay on this desktop. Pause compares the windows from before and after your call. It suggests just the new ones to park and brings your project back with your next step.",
  ],
];

export function Guide() {
  return (
    <>
      <section id="compare" className="compare">
        <div className="wrap section">
          <h2>
            Already use <em>virtual desktops?</em>
          </h2>
          <div className="methods">
            {methods.map(([name, title, body]) => (
              <article key={name}>
                <div>{name}</div>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
          <Shortcuts />
        </div>
      </section>
      <div className="assurances wrap">
        <div>
          <ShieldCheck /> <strong>Local by design</strong>
          <p>
            Miniatures use app icons and window positions. Your screen is never
            recorded.
          </p>
        </div>
        <div>
          <PanelRightClose /> <strong>Always within reach</strong>
          <p>
            Windows minimize to the taskbar. Reopen one yourself and Pause lets
            it go.
          </p>
        </div>
        <div>
          <Undo2 /> <strong>Room to change your mind</strong>
          <p>
            Undo the last pause, resume or switch from the tray. Bring
            everything back in one go.
          </p>
        </div>
      </div>
      <section id="faq" className="wrap section faq">
        <div>
          <div className="caption">FAQ</div>
          <h2>
            Before you
            <br /> <em>pause.</em>
          </h2>
        </div>
        <div>
          {questions.map(([q, a]) => (
            <details key={q}>
              <summary>
                {q}
                <Plus size={19} />
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
      <section className="end">
        <div className="caption">
          <Windows /> Windows 11 · x64 · Private preview
        </div>
        <h2>
          When the call ends,
          <br />
          <em>know where to start.</em>
        </h2>
        <p>Try the full return, right here in your browser.</p>
        <div className="heroActions">
          <a className="btn" href="#demo">
            Try it live ↗
          </a>
          <Release />
        </div>
      </section>
    </>
  );
}
