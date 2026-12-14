"use client";
import { Desktop } from "./Desktop";
import { useState, useEffect } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowLeftRight,
  Check,
  CornerDownLeft,
  Layers,
  Pause,
  Play,
  RotateCcw,
} from "lucide-react";
import { projects } from "./projects";
import { AppIcon, Brand } from "./Marks";
import { Edge } from "./Edge";

const work = [0, 1, 2, 3],
  client = [4, 5];

function count(n: number) {
  return n + " window" + (n === 1 ? "" : "s");
}

export default function Demo({
  index = 0,
  tour = false,
  stop = () => {},
}: {
  index?: number;
  tour?: boolean;
  stop?: () => void;
}) {
  const project = projects[index];
  const { apps, icons, note: initialNote, title } = project;
  const labels = [
    "Choose what to pause",
    project.interruption,
    "Back to " + title,
    "Welcome back",
  ];
  const [step, go] = useState(0);
  const [selected, setSelected] = useState([0, 1, 2]);
  const [aside, setAside] = useState(client);
  const [note, setNote] = useState(initialNote);
  const [only, setOnly] = useState(false);
  const [returnStep, setReturnStep] = useState(2);
  useEffect(() => {
    if (!tour) return;
    const timer = setTimeout(() => {
      if (step === 3) stop();
      else go(step + 1);
    }, 4000);
    return () => clearTimeout(timer);
  }, [tour, step, stop]);
  const scenes = [
    [
      "Pause the project",
      selected.includes(3)
        ? apps[3] + " will pause too. Untick it to keep it open."
        : "Keep " + apps[3].toLowerCase() + " open during the interruption.",
      "P",
    ],
    ["Handle the interruption", project.detail, ""],
    [
      "Review what changed",
      "Pause suggests the two new windows. Choose which to keep open.",
      "R",
    ],
    [
      "Pick up where you left off",
      "Your project and next step return together.",
      "",
    ],
  ];
  const shared = work.filter((id) => !selected.includes(id));
  const current =
    step === 0 ? work : step === 3 ? selected : [...client, ...shared];
  const chosen = step === 0 ? selected : aside;
  const canChoose = step === 0 || step === 2;
  const parked = only ? [] : aside;
  function flip(id: number) {
    const update = step === 0 ? setSelected : setAside;
    update((old) =>
      old.includes(id) ? old.filter((x) => x !== id) : [...old, id],
    );
  }
  function reset() {
    go(0);
    setSelected([0, 1, 2]);
    setAside(client);
    setOnly(false);
    setNote(initialNote);
  }
  function resume(keep: boolean) {
    setReturnStep(step);
    setOnly(keep);
    go(3);
  }
  function advance() {
    if (step === 3) return reset();
    if (step === 2) return resume(false);
    if (step === 0) {
      if (!selected.length) return;
      setAside(client);
    }
    go(step + 1);
  }
  function hint() {
    if (step === 0) {
      if (!selected.length) return "Choose at least one window to pause.";
      if (!shared.length)
        return "All four will pause. Untick one to keep it open.";
      return (
        (shared.length === 1
          ? apps[shared[0]] + " stays"
          : count(shared.length) + " stay") + " open. Click a window to change."
      );
    }
    if (step === 1)
      return "Two new windows opened. Try the stack on the right.";
    if (step === 2)
      return aside.length ? (
        <button onClick={() => resume(true)}>
          <Play size={11} /> Resume only · keep everything open
        </button>
      ) : (
        "All your current windows will stay open."
      );
    if (!parked.length) return "All current windows stayed open.";
    const kept = [...client, ...shared].filter((id) => !parked.includes(id));
    return (
      count(parked.length) +
      " parked." +
      (kept.length === 1
        ? " " + apps[kept[0]] + " stayed open."
        : kept.length
          ? " The others stayed open."
          : "")
    );
  }
  const action = [
    <>
      <Pause size={16} />
      Pause {count(selected.length)}
    </>,
    <>
      Review my return <ArrowRight size={16} />
    </>,
    aside.length ? (
      <>
        <ArrowLeftRight size={16} />
        Pause {count(aside.length)} &amp; switch
      </>
    ) : (
      <>Resume only</>
    ),
    <>
      <RotateCcw size={15} />
      Try again
    </>,
  ][step];
  return (
    <section
      id="interactive"
      aria-label="Interactive browser demo"
      className="demo"
      onPointerDownCapture={(e) => {
        if (!(e.target as HTMLElement).closest(".backStep")) stop();
      }}
      onKeyDownCapture={(e) => {
        if (e.key !== "Tab") stop();
      }}
    >
      <div className="demoHeading">
        <strong>Try the {project.task} example</strong>
        <span>Interactive demo · Your real windows stay untouched</span>
      </div>
      <div className="device">
        <Desktop
          project={project}
          step={step}
          selected={selected}
          parked={parked}
        />
        <div className="deck">
          <div className="bar">
            <Brand />
            <span className="progress" aria-live="polite">
              <i />
              {tour ? "Playing tour" : "Interactive demo"} · {step + 1}/4
            </span>
            {step > 0 && (
              <button
                className="restart"
                onClick={reset}
                title="Start over"
                aria-label="Start over"
              >
                <RotateCcw size={15} />
              </button>
            )}
          </div>
          <div className="scene">
            <h2 aria-live="polite">{labels[step]}</h2>
            <div className="windows" key={step} data-state={step}>
              {current.map((id) => (
                <button
                  type="button"
                  disabled={!canChoose}
                  key={id}
                  onClick={() => flip(id)}
                  aria-pressed={canChoose ? chosen.includes(id) : undefined}
                  className="window"
                >
                  <span className="dots" />
                  <AppIcon id={icons[id]} />
                  <span>{apps[id]}</span>
                  {canChoose && (
                    <span className="tick">
                      {chosen.includes(id) && (
                        <Check size={11} strokeWidth={3} />
                      )}
                    </span>
                  )}
                </button>
              ))}
            </div>
            {step === 0 ? (
              <label className="context">
                <span>Next</span>
                <input
                  maxLength={60}
                  aria-label="Next step"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.nativeEvent.isComposing)
                      advance();
                  }}
                  placeholder="Leave yourself a next step"
                />
              </label>
            ) : (
              <div className="context" key={"note" + step}>
                {step === 3 ? (
                  <>
                    <Check size={16} />
                    <span>{note || title + " is back."}</span>
                  </>
                ) : step === 2 ? (
                  <>
                    <ArrowLeft size={16} />
                    <span>{note || "Check what to put aside"}</span>
                  </>
                ) : (
                  <>
                    <Layers size={16} />
                    <span>
                      {title} · {count(selected.length)} parked
                    </span>
                  </>
                )}
              </div>
            )}
            <button
              className="go"
              disabled={step === 0 && !selected.length}
              onClick={advance}
            >
              {action}
              {step === 0 && <CornerDownLeft size={14} />}
            </button>
            <div className="hint" role="status">
              {hint()}
            </div>
          </div>
        </div>
        {step === 1 && (
          <Edge
            title={title}
            note={note}
            windows={selected.map((id) => icons[id])}
            resume={() => resume(true)}
          />
        )}
        {tour && (
          <div className="timeline" key={step}>
            <i />
          </div>
        )}
      </div>
      <div className="story">
        <div className="storyText" key={step}>
          <strong>{scenes[step][0]}</strong>
          <span>{scenes[step][1]}</span>
        </div>
        <div className="storyKeys">
          {scenes[step][2] && (
            <>
              <kbd>Ctrl</kbd>
              <kbd>Alt</kbd>
              <kbd>{scenes[step][2]}</kbd>
            </>
          )}
        </div>
        {step > 0 && !tour && (
          <button
            className="backStep"
            onClick={() => go(step === 3 ? returnStep : step - 1)}
          >
            <ArrowLeft size={13} /> Previous step
          </button>
        )}
        {tour ? (
          <button className="backStep" onClick={stop}>
            Stop tour
          </button>
        ) : null}
      </div>
    </section>
  );
}
