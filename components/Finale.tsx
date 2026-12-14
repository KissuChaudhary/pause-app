import Image from "next/image";
import { ArrowUp } from "lucide-react";
import tide from "../public/tide.png";
import { Brand, Mark, Windows } from "./Marks";
import { TryDemo } from "./TryDemo";
import { Release } from "./Release";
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
          Go ahead.
          <br />
          Take the call<span>.</span>
        </h2>
        <p>Your project will be right here.</p>
        <div className="heroActions">
          <TryDemo label="Try Pause in your browser" />
          {process.env.NEXT_PUBLIC_DOWNLOAD_URL && <Release />}
        </div>
        <small>
          <Windows /> Windows 11 x64 ·{" "}
          {process.env.NEXT_PUBLIC_DOWNLOAD_URL
            ? "Portable preview"
            : "Private preview · v0.8"}
        </small>
      </section>
      <footer className="wrap">
        <a href="#top">
          <Brand />
        </a>
        <span>© 2026 Pause</span>
        <a href="#answers">FAQ</a>
        <a href="#top">
          Back to top <ArrowUp size={16} />
        </a>
      </footer>
    </div>
  );
}
