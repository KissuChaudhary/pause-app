import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowUp } from "lucide-react";
import tide from "../public/tide.png";
import { Brand, Mark } from "./Marks";
import { TryDemo } from "./TryDemo";
import { Release, ReleaseInfo } from "./Release";
export function Finale() {
  return (
    <div className="finale">
      <div className="tide">
        <Image alt="" fill sizes="100vw" src={tide} />
      </div>
      <section id="preview" className="preview">
        <div className="appTile" aria-hidden="true">
          <Mark />
        </div>
        <h2>
          Everything <br />
          within reach<span>.</span>
        </h2>
        <p>Free for Windows 11. No account needed.</p>
        <Link className="exploreLink" href="/features">
          Explore all 12 feature categories <ArrowUpRight size={17} />
        </Link>
        <div className="heroActions">
          <Release />
          <TryDemo secondary />
        </div>
        <ReleaseInfo />
      </section>
      <footer className="wrap">
        <a href="#top">
          <Brand />
        </a>
        <span>© 2026 Midstep</span>
        <a href="/features">Features</a>
        <a href="/whats-new">Try Midstep</a>
        <a href="#answers">FAQ</a>
        <a href="#top">
          Back to top <ArrowUp size={16} />
        </a>
      </footer>
    </div>
  );
}
