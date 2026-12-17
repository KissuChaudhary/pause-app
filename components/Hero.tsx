"use client";
import Image from "next/image";
import {
  Mouse,
  Play,
  HardDrive,
  UserRoundCheck,
  ChartNoAxesColumn,
  SlidersHorizontal,
} from "lucide-react";
import { Brand } from "./Marks";
import { Release, ReleaseInfo } from "./Release";
import { ToolDock } from "./film/ToolDock";
import { useFilm } from "./film/useFilm";
import Link from "next/link";
import ribbons from "../public/ribbons.png";

export function Hero() {
  const ref = useFilm();
  return (
    <section ref={ref} id="top" className="reel">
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
              <Link href="/whats-new">Try Midstep</Link>
              <a href="#answers">Questions</a>
            </nav>
            <Release compact />
          </header>
          <div className="headline">
            <p>
              Windows 11 <i /> Local file processing <i /> Free
            </p>
            <h1>
              The utility notch <br />
              Windows 11 is missing<span>.</span>
            </h1>
          </div>
          <div className="projectChip">
            <ToolDock />
          </div>
          <div className="pitch">
            <p>
              Shake a file to catch it, park whole workspaces, merge PDFs, hide
              private details in screenshots and know when your coding agent
              needs you, all from the top of your screen.
            </p>
            <div className="heroActions">
              <Release />
              <a href="#features" className="watch">
                <Play size={16} /> See it in action
              </a>
            </div>
            <ReleaseInfo />
            <ul className="trustStrip">
              <li>
                <HardDrive />
                Files stay on your PC
              </li>
              <li>
                <UserRoundCheck />
                No account
              </li>
              <li>
                <ChartNoAxesColumn />
                Zero telemetry
              </li>
              <li>
                <SlidersHorizontal />
                Choose your alerts
              </li>
            </ul>
          </div>
          <a className="scrollHint" href="#how">
            <Mouse size={19} /> Scroll to explore
          </a>
        </div>
      </div>
    </section>
  );
}
