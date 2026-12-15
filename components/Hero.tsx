"use client";
import Image from "next/image";
import { Mouse, Play } from "lucide-react";
import { Brand } from "./Marks";
import { Release, ReleaseInfo } from "./Release";
import { ToolDock } from "./film/ToolDock";
import { beats, end } from "./film/frames";
import type { CSSProperties } from "react";
import { Scene } from "./film/Scene";
import { useFilm } from "./film/useFilm";
import Link from "next/link";
import ribbons from "../public/ribbons.png";

export function Hero() {
  const ref = useFilm();
  return (
    <section
      ref={ref}
      id="top"
      className="reel"
      style={{ "--length": end } as CSSProperties}
    >
      {beats.map(({ id }, index) => (
        <div
          key={id}
          className="chapterAnchor"
          id={"show-" + id}
          style={{ "--step": index + 1 } as CSSProperties}
        >
          {index === 0 && (
            <>
              <span id="features" />
              <span id="how" />
            </>
          )}
        </div>
      ))}
      <div className="pin">
        <div className="silk">
          <Image src={ribbons} fill alt="" sizes="100vw" preload />
        </div>
        <div aria-hidden="true" className="props">
          {[
            "folder",
            "bubble",
            "keycap",
            "alarm",
            "pearl",
            "spark",
            "bead",
            "glint",
          ].map((name) => (
            <div key={name} className={"prop " + name}>
              <i />
            </div>
          ))}
        </div>
        <div className="opening">
          <header className="navbar wrap">
            <Brand />
            <nav>
              <a href="#how">How it works</a>
              <Link className="featureNav" href="/features">
                All features
              </Link>
              <a href="#answers">Questions</a>
            </nav>
            <Release compact />
          </header>
          <h1>
            A top drawer <br />
            for Windows<span>.</span>
          </h1>
          <div className="projectChip">
            <ToolDock />
          </div>
          <div className="pitch">
            <p>
              Switch projects, redact screenshots and mute your mic{" "}
              <br className="wide" />
              from one little notch at the top of your screen.
            </p>
            <div className="heroActions">
              <Release />
              <a href="#features" className="watch">
                <Play size={16} /> See it in action
              </a>
            </div>
            <ReleaseInfo />
          </div>
          <a className="scrollHint" href="#how">
            <Mouse size={19} /> Scroll to explore
          </a>
        </div>

        <Scene />
      </div>
    </section>
  );
}
