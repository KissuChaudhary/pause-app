import { useState } from "react";
import {
  ArrowLeftRight,
  Check,
  EyeOff,
  FileText,
  Mic,
  MicOff,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
} from "lucide-react";
import { AppIcon, Mark } from "../Marks";

function Top({ title, detail }: { title: string; detail: string }) {
  return (
    <div className="sampleTop">
      <Mark />
      {title}
      <small>{detail}</small>
    </div>
  );
}

export function Capture() {
  const [hidden, set] = useState(false);
  return (
    <>
      <Top title="Screenshot" detail="Just now" />
      <div className="receipt">
        <div>
          <b>Studio North</b>
          <strong>$480.00</strong>
        </div>
        <div>
          <span>Design services</span>
          <span>Paid</span>
        </div>
        <div>
          <em>Bill to</em>
          <span className={hidden ? "covered" : ""}>
            {hidden ? "Address hidden" : "28 Meadow Lane"}
          </span>
        </div>
      </div>
      <button className="doIt" onClick={() => set(!hidden)}>
        {hidden ? (
          <>
            <RotateCcw />
            Undo redaction
          </>
        ) : (
          <>
            <EyeOff />
            Redact address
          </>
        )}
      </button>
    </>
  );
}

export function Documents() {
  const [reversed, swap] = useState(false);
  const [merged, merge] = useState(false);
  const docs = ["Proposal", "Estimate"];
  if (reversed) docs.reverse();
  return (
    <>
      <Top
        title="PDF Studio"
        detail={merged ? "Merged · 6 pages" : "2 files · 6 pages"}
      />
      <div className="sampleFiles">
        {merged ? (
          <div role="status">
            <FileText />
            <strong>{docs.join(" + ")}.pdf</strong>
          </div>
        ) : (
          <>
            {docs.map((name, i) => (
              <div key={name}>
                <i className={name === "Estimate" ? "gold" : ""} />
                <span>
                  {i + 1} · {name}
                </span>
              </div>
            ))}
            <button aria-label="Swap PDF order" onClick={() => swap(!reversed)}>
              <ArrowLeftRight />
            </button>
          </>
        )}
      </div>
      <button className="doIt" onClick={() => merge(!merged)}>
        {merged ? "Edit files" : "Merge 2 PDFs"}
      </button>
    </>
  );
}

export function Call() {
  const [muted, mute] = useState(false);
  const [level, volume] = useState(62);
  return (
    <>
      <Top title="Meeting Mode" detail="Headphones" />
      <div className="soundDemo">
        <div className="meter" data-muted={muted} aria-hidden>
          {[7, 16, 30, 13, 25, 42, 33, 17, 12, 26, 35, 14, 24, 12, 8].map(
            (n, i) => (
              <i
                key={i}
                style={{
                  height: muted ? 4 : n,
                  animationDelay: -i * 0.37 + "s",
                }}
              />
            ),
          )}
        </div>
        <label>
          {level ? <Volume2 /> : <VolumeX />}
          <input
            aria-label="Demo volume"
            type="range"
            value={level}
            onChange={(e) => volume(Number(e.target.value))}
          />
          <b>{level}%</b>
        </label>
      </div>
      <button className="doIt" onClick={() => mute(!muted)}>
        {muted ? (
          <>
            <MicOff />
            Unmute mic
          </>
        ) : (
          <>
            <Mic />
            Mute mic
          </>
        )}
      </button>
    </>
  );
}

const shades = [
  ["#FF531A", "255, 83, 26", "15°, 100%, 55%"],
  ["#52D88F", "82, 216, 143", "147°, 63%, 58%"],
  ["#A6B8FF", "166, 184, 255", "228°, 100%, 83%"],
  ["#FFBD79", "255, 189, 121", "30°, 100%, 74%"],
];
export function ColorStudio() {
  const [color, pick] = useState(0);
  const [format, change] = useState(0);
  return (
    <>
      <Top title="Color Studio" detail="Command Studio" />
      <div className="sampleColor" style={{ background: shades[color][0] }}>
        <strong>{shades[color][format]}</strong>
        <div>
          {shades.map(([hex], i) => (
            <button
              key={hex}
              aria-pressed={color === i}
              style={{ background: hex }}
              onClick={() => pick(i)}
              aria-label={hex}
            >
              {color === i && <Check />}
            </button>
          ))}
        </div>
      </div>
      <div className="formats">
        {["HEX", "RGB", "HSL"].map((name, i) => (
          <button
            key={name}
            aria-pressed={format === i}
            onClick={() => change(i)}
          >
            {name}
          </button>
        ))}
      </div>
    </>
  );
}

export function Workspace() {
  const apps = ["VS Code", "Chrome", "Figma"];
  const [parked, setParked] = useState<string[]>([]);
  const [last, setLast] = useState<string[]>([]);
  const paused = parked.length > 0;
  const [kept, setKept] = useState(false);
  function change(next: string[]) {
    setLast(parked);
    setParked(next);
  }
  return (
    <>
      <Top
        title="Product launch"
        detail={paused ? parked.length + " parked" : "3 windows"}
      />
      <div className="sampleWork">
        <strong aria-live="polite">
          {paused ? "Bring back one window" : "Checkout redesign"}
        </strong>
        <div>
          {apps.map((name, i) =>
            paused ? (
              <button
                key={name}
                aria-label={"Resume " + name}
                disabled={!parked.includes(name)}
                onClick={() => change(parked.filter((app) => app !== name))}
              >
                <AppIcon id={i} />
                {parked.includes(name) ? name : "Open"}
              </button>
            ) : (
              <AppIcon key={name} id={i} />
            ),
          )}
        </div>
        <span aria-live="polite">
          {kept ? "Saved for later" : "Next"} · Finish the checkout animation
        </span>
      </div>
      <div className="workActions">
        {paused && (
          <button aria-pressed={kept} onClick={() => setKept(!kept)}>
            {kept ? (
              <>
                <Check /> Saved
              </>
            ) : (
              "Keep for later"
            )}
          </button>
        )}
        {last.length > 0 && (
          <button
            onClick={() => {
              setParked(last);
              setLast([]);
            }}
          >
            Undo
          </button>
        )}
        <button className="doIt" onClick={() => change(paused ? [] : apps)}>
          {paused ? (
            <>
              <Play /> Resume project
            </>
          ) : (
            <>
              <Pause /> Pause 3 windows
            </>
          )}
        </button>
      </div>
    </>
  );
}

export function Agent() {
  const [opened, jump] = useState(false);
  return (
    <>
      <Top
        title={opened ? "Antigravity" : "Focus & agents"}
        detail="Product launch"
      />
      <div className="agentPreview" role="status">
        {opened ? (
          <>
            <b>Antigravity App</b>
            <code>Run the test suite?</code>
            <span>Answer the question in Antigravity.</span>
          </>
        ) : (
          <>
            <b>Antigravity App</b>
            <strong>Product launch</strong>
            <span>Question waiting</span>
          </>
        )}
      </div>
      <button className="doIt" onClick={() => jump(!opened)}>
        {opened ? "Back to alert" : "Return to Antigravity"}
      </button>
    </>
  );
}
