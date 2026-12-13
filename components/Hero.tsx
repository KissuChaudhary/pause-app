"use client";
import { useState } from "react";
import Image from "next/image";
import { ArrowDown, Play, Square } from "lucide-react";
import ridge from "../public/ridge.png";
import Demo from "./Demo";
import { QuickReturn } from "./QuickReturn";
import { Windows, Brand } from "./Marks";
import { Release } from "./Release";

import { Story } from "./Story";

export function Hero() {
  const [index, choose] = useState(0);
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
    <>
      <section className="hero" id="top">
        <Image
          className="ridge"
          alt=""
          src={ridge}
          fill
          sizes="100vw"
          preload
        />
        <header className="wrap navbar">
          <a href="#top" aria-label="Pause home">
            <Brand />
          </a>
          <nav aria-label="Main">
            <a href="#story">How it works</a>
            <a href="#inside">Features</a>
            <a href="#compare">Why Pause?</a>
            <a href="#faq">FAQ</a>
          </nav>
          <Release compact />
        </header>
        <div className="wrap frame">
          <div className="intro">
            <div className="system">
              <Windows /> For Windows 11
            </div>
            <h1>
              A back button <br />
              <em>for your work.</em>
            </h1>
            <p>
              Park a project when a call comes in. Pause spots the windows you
              opened during the call, so you can put them aside and return to
              your layout and next step.
            </p>
            <div className="heroActions">
              <a className="btn" href="#demo" onClick={() => play(false)}>
                Try the demo <ArrowDown size={17} />
              </a>
              <button className="watch" onClick={start}>
                {tour ? (
                  <>
                    <Square size={12} fill="currentColor" />
                    Stop tour
                  </>
                ) : (
                  <>
                    <Play size={13} fill="currentColor" />
                    Watch tour <span>0:16</span>
                  </>
                )}
              </button>
            </div>
          </div>
          <QuickReturn />
        </div>
      </section>
      <Story
        index={index}
        set={(i) => {
          play(false);
          choose(i);
        }}
      />
      <Demo
        index={index}
        key={index + "-" + run}
        tour={tour}
        stop={() => play(false)}
      />
    </>
  );
}
