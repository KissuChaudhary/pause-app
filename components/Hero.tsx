"use client";
import { useState } from "react";
import { ArrowDownRight, CornerUpLeft, Play, Square } from "lucide-react";
import Demo from "./Demo";

export function Hero() {
  const [tour, play] = useState(false);
  const [run, restart] = useState(0);
  function start() {
    if (tour) {
      play(false);
      return;
    }
    restart(run + 1);
    play(true);
    document.getElementById("demo")?.scrollIntoView({ block: "center" });
  }
  return (
    <section className="hero">
      <div className="intro">
        <h1>
          A back button{" "}
          <span className="keycap" aria-hidden="true">
            <CornerUpLeft strokeWidth={2.8} />
          </span>{" "}
          <span>for work.</span>
        </h1>
        <p>
          Park a project when life interrupts. Get your windows back
          <br className="wide" /> in place, with a note on what to do next.
        </p>
        <div className="heroActions">
          <a className="btn" href="#demo" onClick={() => play(false)}>
            Try it live <ArrowDownRight size={18} />
          </a>
          <button className="watch" onClick={start}>
            {tour ? (
              <>
                <Square size={12} fill="currentColor" />
                Stop tour
              </>
            ) : (
              <>
                <Play size={14} fill="currentColor" />
                Watch tour <span>0:16</span>
              </>
            )}
          </button>
        </div>
      </div>
      <Demo key={run} tour={tour} stop={() => play(false)} />
    </section>
  );
}
