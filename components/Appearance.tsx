"use client";
import { useState, type CSSProperties } from "react";
import Image from "next/image";
import valley from "../public/valley.png";
import { AppIcon, Brand } from "./Marks";
import { Check, Layers, Play } from "lucide-react";

const colours = [
  ["Mint", "#56dd9d"],
  ["Amber", "#ffb24b"],
  ["Peach", "#ff9373"],
  ["Rose", "#ff8c9d"],
  ["Stone", "#d9d9cd"],
];
const themes = ["Frost", "Black", "Light", "Graphite"];
export function Appearance() {
  const [theme, set] = useState("Frost"),
    [accent, tint] = useState(0),
    [resumed, resume] = useState(false),
    [edge, place] = useState("Right");
  return (
    <section id="themes" className="wrap customize">
      <div
        className="themeScene"
        style={{ "--choice": colours[accent][1] } as CSSProperties}
      >
        <Image src={valley} alt="" fill sizes="(max-width:850px) 96vw, 610px" />
        <div className="glass sample" data-theme={theme}>
          <Brand />
          <h3 key={String(resumed)}>
            {resumed ? "Welcome back" : "Pick up where you left off"}
          </h3>
          <div className="sampleProject">
            <div>
              <span className="stackMini">
                {[1, 0, 2].map((id) => (
                  <AppIcon key={id} id={id} />
                ))}
              </span>
              <div>
                <strong>Product launch</strong>
                <small>
                  {resumed ? "3 windows resumed" : "3 windows · 24 min ago"}
                </small>
              </div>
            </div>
            <div>
              <span>Finish checkout</span>
              <button className="sampleAction" onClick={() => resume(!resumed)}>
                {resumed ? (
                  "Reset"
                ) : (
                  <>
                    <Play size={11} /> Resume
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
        {!resumed && edge !== "Hidden" && (
          <div className={"edgeSample " + edge}>
            <Layers size={16} />1
          </div>
        )}
      </div>
      <div className="controls">
        <div className="caption">Appearance</div>
        <h2>
          Make it fit
          <br />
          <em>your desktop.</em>
        </h2>
        <p>
          Try a finish and an accent. Drag the stack up or down in Pause, switch
          sides, or go keyboard-only.
        </p>
        <div className="choice">
          <strong>Theme</strong>
          <div className="segment">
            {themes.map((name) => (
              <button
                key={name}
                aria-pressed={theme === name}
                onClick={() => set(name)}
              >
                {name}
              </button>
            ))}
          </div>
        </div>
        <div className="choice">
          <strong>Accent</strong>
          <div className="swatch">
            {colours.map(([name, color], i) => (
              <button
                key={name}
                aria-label={name}
                style={{ backgroundColor: color }}
                aria-pressed={accent === i}
                onClick={() => tint(i)}
              >
                {accent === i && <Check size={15} />}
              </button>
            ))}
          </div>
        </div>
        <div className="choice">
          <strong>Edge</strong>
          <div className="segment">
            {["Left", "Right", "Hidden"].map((name) => (
              <button
                key={name}
                aria-pressed={edge === name}
                onClick={() => {
                  resume(false);
                  place(name);
                }}
              >
                {name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
