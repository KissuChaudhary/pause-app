"use client";
import Image from "next/image";
import { Mouse } from "lucide-react";
import { Brand } from "./Marks";
import { Release, ReleaseInfo } from "./Release";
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
            <Release compact />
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
              <Release />
              <TryDemo secondary />
            </div>
            <ReleaseInfo />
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
