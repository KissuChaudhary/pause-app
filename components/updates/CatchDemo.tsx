"use client";

import { useRef, useState, type PointerEvent } from "react";
import {
  ArrowUpRight,
  Check,
  FileText,
  MousePointer2,
  RotateCcw,
} from "lucide-react";
import styles from "./CatchDemo.module.css";

const steps = [
  ["Shake the files", "Two sample files ready to collect."],
  ["Attach both", "Catch has both files. Drag the bundle into the message."],
  ["Try again", "Two sample files attached. Your originals stay put."],
];

// A self-contained illustration. No access to native drag data or the clipboard.
export function CatchDemo() {
  const [step, setStep] = useState(0);
  const drag = useRef<{
    id: number;
    x: number;
    y: number;
    last: number;
    direction: number;
    turns: number;
  } | null>(null);
  const next = () => setStep((current) => (current + 1) % steps.length);

  function move(e: PointerEvent<HTMLDivElement>) {
    const start = drag.current;
    if (!start || start.id !== e.pointerId) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    const card = e.currentTarget;
    const extent = card.parentElement!.offsetWidth;
    card.style.setProperty(
      "--dx",
      Math.max(-extent * 0.2, Math.min(dx, extent * 0.2)) + "px",
    );
    card.style.setProperty(
      "--dy",
      Math.max(-extent * 0.12, Math.min(dy, extent * 0.22)) + "px",
    );
    const travel = e.clientX - start.last;
    if (Math.abs(travel) > 12) {
      if (start.direction && start.direction !== Math.sign(travel))
        start.turns++;
      start.last = e.clientX;
      start.direction = Math.sign(travel);
    }
    if (step === 0 && start.turns >= 2) {
      finish(e);
      setStep(1);
    }
  }

  function finish(e: PointerEvent<HTMLDivElement>) {
    const start = drag.current;
    if (!start || start.id !== e.pointerId) return;
    drag.current = null;
    const card = e.currentTarget;
    card.releasePointerCapture(e.pointerId);
    card.style.removeProperty("--dx");
    card.style.removeProperty("--dy");
    if (
      step === 1 &&
      e.type === "pointerup" &&
      e.clientY - start.y > card.parentElement!.offsetWidth * 0.12
    )
      setStep(2);
  }

  return (
    <div className={styles.stage} data-step={step} data-film="">
      <div
        className={styles.bundle}
        aria-hidden
        onPointerDown={(e) => {
          if (step === 2 || e.button !== 0 || drag.current) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          drag.current = {
            id: e.pointerId,
            x: e.clientX,
            y: e.clientY,
            last: e.clientX,
            direction: 0,
            turns: 0,
          };
        }}
        onPointerMove={move}
        onPointerUp={finish}
        onPointerCancel={finish}
        onLostPointerCapture={finish}
      >
        <div className={styles.tray}>
          <b>Catch</b>
          <span>2 files</span>
        </div>
        <div className={styles.photo}>
          <i />
          Valley.png
        </div>
        <div className={styles.doc}>
          <FileText />
          <i>PDF</i>Brief.pdf
        </div>
        <MousePointer2 className={styles.pointer} strokeWidth={1.6} />
      </div>
      <div className={styles.message} aria-hidden>
        {step === 2 ? (
          <>
            <Check /> 2 files attached
          </>
        ) : (
          <>
            Drop into message <ArrowUpRight />
          </>
        )}
      </div>
      <button type="button" onClick={next} className={styles.advance}>
        {step === 2 ? <RotateCcw /> : <MousePointer2 fill="currentColor" />}
        {steps[step][0]}
      </button>
      <span role="status" className={styles.status}>
        {steps[step][1]}
      </span>
    </div>
  );
}
