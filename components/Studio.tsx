"use client";
import { useState } from "react";
import {
  Layers,
  MapPin,
  Timer,
  FolderClock,
  ChevronRight,
  Check,
  RotateCcw,
  Play,
  BellRing,
  Terminal,
  FileCode2,
  ArrowRight,
} from "lucide-react";
import Image from "next/image";
import coast from "../public/coast.png";
import { AppIcon } from "./Marks";

const stories = [
  [
    Layers,
    "One stack, several projects",
    "A client call turns into another interruption. Hover the edge to find either project. Resume leaves the current apps alone. Use Switch to review them first.",
  ],
  [
    MapPin,
    "Right back to line 42",
    "Attach a file, link or folder with Remember. The optional VS Code extension copies the exact line and column. Check the location, then open it when you’re ready.",
  ],
  [
    Timer,
    "Wait for a build",
    "Follow a running process and get a nudge when it ends. Check the result yourself, or snooze it. For everything else, pick 15 minutes, an hour, tomorrow or a custom time.",
  ],
  [
    FolderClock,
    "A starting point for tomorrow",
    "Save a checkpoint before you shut down. Review attached files, folders and links next time. Pause flags changes using file size and timestamps. Unsaved edits still need saving.",
  ],
] as const;
const examples = [
  ["Product launch", "Finish the checkout animation", [0, 1, 2]],
  ["Client invoice", "Send the revised total", [4, 1]],
  ["Field notes", "Choose three cover photos", [6, 2]],
] as const;

function Stack() {
  const [picked, pick] = useState(-1);
  if (picked >= 0)
    return (
      <>
        <h3>
          <Check /> {examples[picked][0]}
        </h3>
        <p>{examples[picked][1]}</p>
        <div className="resource">Resumed · Other windows stayed open</div>
        <button className="glassAction" onClick={() => pick(-1)}>
          <RotateCcw /> Replay preview
        </button>
      </>
    );
  return (
    <>
      <h3>
        <Layers /> Parked projects
      </h3>
      {examples.map(([name, next, apps], i) => (
        <div className="workspace" key={name}>
          <div>
            <strong>{name}</strong>
            <div>
              {apps.map((n) => (
                <AppIcon key={n} id={n} />
              ))}
              <small>{apps.length} windows</small>
            </div>
          </div>
          <button aria-label={"Resume " + name} onClick={() => pick(i)}>
            <Play size={11} />
            Resume
          </button>
          <span>{next}</span>
        </div>
      ))}
    </>
  );
}
function Source() {
  const [open, show] = useState(false);
  return (
    <>
      <h3>
        <FileCode2 /> {open ? "Checkout.tsx" : "Return details"}
      </h3>
      {open ? (
        <pre className="lineExample">
          40　&lt;Cart /&gt;{"\n"}41　&lt;motion.div{"\n"}
          <mark>42　　transition=&#123;&#123; duration: .25 &#125;&#125;</mark>
          {"\n"}43　&gt;{"\n"}44　　 &lt;Button /&gt;
        </pre>
      ) : (
        <>
          <p>Finish the checkout animation</p>
          <div className="resource">
            <AppIcon id={0} />
            Checkout.tsx <small>Ln 42, Col 7</small>
          </div>
          <div className="resource">
            <AppIcon id={1} />
            localhost:3000
          </div>
        </>
      )}
      <button className="glassAction" onClick={() => show(!open)}>
        {open ? "Back to details" : "Preview saved position"}
        <ArrowRight />
      </button>
    </>
  );
}
function Job() {
  const [state, set] = useState(0);
  return (
    <>
      <h3>
        <BellRing />{" "}
        {["Waiting for build", "Process ended", "Reminder snoozed"][state]}
      </h3>
      <p>
        {
          [
            "Design system · Terminal",
            "Check the terminal for the result.",
            "We’ll remind you again in 15 minutes.",
          ][state]
        }
      </p>
      <div className="resource">
        <Terminal />
        dotnet build <small>{["Running", "Exited", "15 min"][state]}</small>
      </div>
      <button className="glassAction" onClick={() => set((state + 1) % 3)}>
        {["Simulate process exit", "Snooze 15 min", "Replay preview"][state]}
        <ArrowRight />
      </button>
    </>
  );
}
function Checkpoint() {
  const [checked, select] = useState([false, true, true]);
  const [review, set] = useState(false);
  const total = checked.filter(Boolean).length;
  return (
    <>
      <h3>
        <FolderClock /> Product launch
      </h3>
      <p>{review ? "Ready to reopen on your PC" : "Choose what to reopen"}</p>
      {["Checkout.tsx", "Brand assets", "Design brief"].map((file, i) =>
        review && !checked[i] ? null : (
          <button
            key={file}
            className="resource"
            aria-pressed={checked[i]}
            disabled={review}
            onClick={() => select(checked.map((v, k) => (k === i ? !v : v)))}
          >
            <AppIcon id={[0, 6, 1][i]} />
            {file}
            <small>{i === 0 ? "Changed" : ""}</small>
            <span>{checked[i] && <Check size={13} />}</span>
          </button>
        ),
      )}
      <button
        disabled={!total}
        className="glassAction"
        onClick={() => set(!review)}
      >
        {review
          ? "Back to selection"
          : "Review " + total + (total === 1 ? " location" : " locations")}
        <ArrowRight />
      </button>
    </>
  );
}

export function Studio() {
  const [index, set] = useState(0);
  const Preview = [Stack, Source, Job, Checkpoint][index];
  return (
    <section id="inside" className="wrap section studio">
      <div>
        <div className="caption">Beyond window switching</div>
        <h2>
          Save your place.
          <br />
          <em>And your train of thought.</em>
        </h2>
        <div className="chapters">
          {stories.map(([Icon, title, copy], i) => (
            <div key={title}>
              <button aria-pressed={index === i} onClick={() => set(i)}>
                <Icon />
                {title}
                <ChevronRight />
              </button>
              {index === i && <p>{copy}</p>}
            </div>
          ))}
        </div>
      </div>
      <div className="stage">
        <Image src={coast} alt="" fill sizes="(max-width: 850px) 96vw, 644px" />
        <div className="glass" key={index}>
          <Preview />
        </div>
        <small className="interactive">Interactive preview</small>
      </div>
    </section>
  );
}
