"use client";
import Image from "next/image";
import { Mouse, ArrowDown } from "lucide-react";
import { Brand, Windows } from "./Marks";
import { Scene, ProjectChip } from "./film/Scene";
import { useFilm } from "./film/useFilm";
import { TryDemo } from "./TryDemo";
import ribbons from "../public/ribbons.png";

export function Hero() {
  const ref = useFilm();
  return (
    <section ref={ref} id="top" className="reel">
      <div id="how" />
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
              <a href="#features">Features</a>
              <a href="#answers">Questions</a>
            </nav>
            <a className="btn small" href="#preview">
              <Windows />
              {process.env.NEXT_PUBLIC_DOWNLOAD_URL
                ? "Get Pause"
                : "Windows preview"}
            </a>
          </header>
          <h1>
            A back button
            <br />
            for your work<span>.</span>
          </h1>
          <div className="pitch">
            <p>
              Put a project aside. Get your windows, layout
              <br className="wide" /> and next step back together.
            </p>
            <div className="heroActions">
              <TryDemo />
              <a className="watch" href="#how">
                See how it works <ArrowDown size={16} />
              </a>
            </div>
            <small>Windows 11 · Private preview</small>
          </div>
          <a className="scrollHint" href="#how">
            <Mouse size={19} /> Scroll to explore
          </a>
        </div>
        <ProjectChip />
        <Scene />
      </div>
    </section>
  );
}
