import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowDown, ArrowUp } from "lucide-react";
import { Brand } from "../../components/Marks";
import { Release, ReleaseInfo } from "../../components/Release";
import { file, version } from "../../components/releaseTarget";
import { CatchDemo } from "../../components/updates/CatchDemo";
import "./updates.css";

export const metadata: Metadata = {
  title: "Try Midstep — a five-minute walkthrough for Windows 11",
  description:
    "Try Catch in your browser, see how Midstep handles screenshots, Shelf, Dev and Focus, then follow five steps from download to your first parked workspace.",
};

const stories = [
  {
    id: "shelf",
    tool: "Shelf & Spaces",
    title: "One trip for the whole project.",
    image: "selection",
    height: 444,
    alt: "Two PDF cards selected on Shelf with Move to, Merge and Zip actions",
    copy: "Select a proposal and its appendix. Merge them, zip them or drag them out together. Create a Space and pick everything that belongs in it in one pass.",
    detail:
      "Drop straight onto a Space from Explorer. Changed your mind? Undo puts each item back in its previous Space.",
  },
  {
    id: "capture",
    tool: "Screenshots & pins",
    title: "One detail stays private.",
    image: "mosaic",
    height: 480,
    alt: "A screenshot with a mosaic over a private detail and controls to compare, undo and copy",
    copy: "Draw over a name or address. The mosaic covers it with a new pattern. Hold Original to compare, then choose Done and drag the edited image straight into a message.",
    detail:
      "Pin it above your work and scroll to zoom. Hold Shift while scrolling to see through the pin, or click the percentage to reset the size.",
  },
  {
    id: "developers",
    tool: "Dev",
    title: "Which project needs you?",
    image: "dev-hybrid-board",
    height: 444,
    alt: "Dev groups an Antigravity question and a local Vite server by project",
    copy: "A question in one project. A server on port 5173 in another. Dev groups agents, builds and local servers by project and brings waiting requests to the top.",
    detail:
      "Check which process owns a port before you stop it. Keep Dev in the notch, or open it from search only when you need it.",
  },
  {
    id: "focus",
    tool: "Focus",
    title: "Give the detour ten minutes.",
    image: "focus-finished",
    height: 444,
    alt: "A completed focus session shows the next step and offers Resume, Switch or five more minutes",
    copy: "Start a timer from a parked workspace. When the time is up, your next step is right there. Resume alongside what’s open, switch back or take another five minutes.",
    detail:
      "For a deadline, set a workspace reminder. For a note that should wait until you return to a document, use a context cue.",
  },
  {
    id: "commands",
    tool: "Command Studio",
    title: "Type the port. Skip the hunt.",
    image: "dev-search-intent",
    height: 444,
    alt: "Command Studio search for 3000 offers Open Dev for a Node.js server on localhost",
    copy: "Press Ctrl + Alt + K and type 3000. Command Studio finds the local server on that port, and Enter opens Dev even if its tab is hidden. Back returns to your search.",
    detail:
      "Open it with an empty search to see what needs attention first, such as an agent question or a workspace to resume. Type 3000 + 500 and you get 3,500 instead.",
  },

];

const steps: [string, React.ReactNode][] = [
  [
    "Install it",
    <>
      Run {file}. If SmartScreen says the publisher is unknown,{" "}
      <Link href="/#install">check the file first</Link>, then choose More
      info and Run anyway.
    </>,
  ],
  [
    "Find the notch",
    "Hover at the top of your screen for a peek. Click to keep it open, or pull down and release over a tool. Ctrl + Alt + K opens Command Studio.",
  ],
  [
    "Park what you’re doing",
    "Press Ctrl + Alt + P, choose the windows to set aside, type your next step and press Enter. They stay open on the taskbar. Ctrl + Alt + D brings you back.",
  ],
  [
    "Give a file a shake",
    "Start dragging a file in Explorer and shake the pointer. Drop it into Catch, add one from another folder, then drag both into an email.",
  ],
  [
    "Connect a coding tool, if you use one",
    "Open Settings → Agents, choose Connect beside your tool and Allow alerts. A new session may be needed before the first alert.",
  ],
];

const details = [
  [
    "workspaces",
    "Workspaces",
    "Set a focus timer for a parked project. Attach a file from its Shelf menu and see the next step when it’s time to return.",
  ],
  [
    "clipboard",
    "Clipboard",
    "Pick up copied text, images and colors from a single timeline. With history off, you can still paste a picture directly into Catch or Shelf.",
  ],
  [
    "pdf",
    "PDF Studio",
    "Spot matching filenames by folder. Drag to the marker or use Alt + arrows to reorder documents. Undo a move or removal.",
  ],
  [
    "files",
    "File tools",
    "Keep both files when a ZIP contains matching names. Find a saved GIF with Show instead of saving a second copy.",
  ],
  [
    "audio",
    "Audio & meetings",
    "Recognized call apps start unchecked when you park windows for a meeting. If Windows can’t confirm mute, Midstep says so.",
  ],
  [
    "settings",
    "Notch & settings",
    "Choose whether to show Dev or enable shake to Catch. Undo a theme change, repair a broken startup entry or copy build details.",
  ],
];

export default function UpdatesPage() {
  return (
    <main className="updates" id="top">
      <div className="updateHero">
        <header className="navbar wrap">
          <Link href="/" aria-label="Midstep home">
            <Brand />
          </Link>
          <nav>
            <Link href="/" className="featureNav">
              Overview
            </Link>
            <Link href="/features">All features</Link>
            <Link href="/#answers">Questions</Link>
          </nav>
          <Release compact />
        </header>
        <div className="updateTitle wrap">
          <h1>
            Try Midstep<span>.</span>
          </h1>
          <p>
            Shake a file below, see a few everyday moments, then{" "}
            <a href="#first-steps">
              take Midstep for a spin <ArrowDown size={16} />
            </a>
          </p>
        </div>
      </div>
      <div className="wrap updateFeed">
        <section aria-labelledby="moments">
          <div className="updateLabel">
            <h2 id="moments">Try it here</h2>
            <span>Interactive sample · Nothing on your PC is touched</span>
          </div>
          <article className="updateStory" id="catch">
            <CatchDemo />
            <div>
              <strong>Catch</strong>
              <h3>Bring the drop zone to you.</h3>
              <p>
                Start dragging a file and give the pointer a little shake. Catch
                appears beside it. Collect files from different folders, then
                drag the whole bundle into one message.
              </p>
              <p>
                Shake the sample cards, then drag them down to the message. The
                button walks you through the same steps.
              </p>
              <Link href="/features#shelf">
                How Catch works <ArrowUpRight />
              </Link>
            </div>
          </article>
          {stories.map(
            ({ id, tool, title, copy, detail, image, height, alt }) => (
              <article key={id} className="updateStory" id={id}>
                <div className="updateArt">
                  <Image
                    unoptimized
                    src={"/notch/preview/" + image + ".png"}
                    width={704}
                    height={height}
                    style={{ aspectRatio: "704 / " + height }}
                    alt={alt}
                  />
                </div>
                <div>
                  <strong>{tool}</strong>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                  <p>{detail}</p>
                  <Link href={"/features#" + id}>
                    Explore {tool} <ArrowUpRight />
                  </Link>
                </div>
              </article>
            ),
          )}
          <h3 className="smallerChanges">
            The everyday details<span>.</span>
          </h3>
          <div className="changeList">
            {details.map(([id, title, copy]) => (
              <Link href={"/features#" + id} key={id}>
                <strong>
                  {title} <ArrowUpRight size={18} />
                </strong>
                {copy}
              </Link>
            ))}
          </div>
        </section>
        <section
          id="first-steps"
          className="available"
          aria-labelledby="first-steps-title"
        >
          <div className="updateLabel">
            <h2 id="first-steps-title">Your first five minutes</h2>
            <span>Midstep {version} · Windows 11 x64</span>
          </div>
          <h3>
            From download to your first detour<span>.</span>
          </h3>
          <ol className="firstSteps">
            {steps.map(([title, copy]) => (
              <li key={title}>
                <strong>{title}</strong>
                <span>{copy}</span>
              </li>
            ))}
          </ol>
          <div className="heroActions">
            <Release />
            <Link className="watch" href="/features">
              All features <ArrowUpRight size={16} />
            </Link>
          </div>
          <ReleaseInfo />
        </section>
        <div className="updateFoot">
          <Link href="/">Midstep home</Link>
          <a href="#top">
            Back to top <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </main>
  );
}
