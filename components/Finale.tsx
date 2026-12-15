import Image from "next/image";
import { ArrowUp } from "lucide-react";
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
        <div className="heroActions">
          <Release />
          <TryDemo secondary />
        </div>
        <ReleaseInfo />
        <a className="setupLink" href="#install">
          How to install Pause
        </a>
      </section>
      <footer className="wrap">
        <a href="#top">
          <Brand />
        </a>
        <span>© 2026 Pause</span>
        <a href="/features">Features</a>
        <a href="#answers">FAQ</a>
        <a href="#top">
          Back to top <ArrowUp size={16} />
        </a>
      </footer>
    </div>
  );
}
