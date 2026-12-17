import { NotchPeek } from "./film/NotchPeek";
import {
  ArrowRight,
  Files,
  ScanText,
  Layers,
  Terminal,
  ClipboardPaste,
  Hand,
} from "lucide-react";
const comparisons = [
  [
    Hand,
    "shelf",
    "Hunting for files to attach",
    "Shake one to Catch it, then drop both in",
    "#catch",
  ],
  [
    Layers,
    "workspaces",
    "Clearing windows for a call",
    "Park a workspace in Meeting Mode",
    "#show-workspaces",
  ],
  [
    Terminal,
    "developers",
    "Checking the terminal again",
    "Get agent and build alerts",
    "#show-developers",
  ],
  [
    Files,
    "pdf",
    "Uploading two PDFs to a website",
    "Merge them locally in PDF Studio",
    "#show-pdf",
  ],
  [
    ScanText,
    "capture",
    "Opening an editor after a snip",
    "Hide details, copy text or pin the shot",
    "#show-capture",
  ],
  [
    ClipboardPaste,
    "calculator",
    "Saving a copied image just to attach it",
    "Paste it on the Shelf and drag it out",
    "#show-shelf",
  ],
] as const;
export function Detours() {
  return (
    <section className="detours wrap" id="how">
      <h2>
        One notch instead of <span>ten detours.</span>
      </h2>
      <NotchPeek />
      <div className="comparisons">
        {comparisons.map(([Icon, id, before, after, href]) => (
          <a key={href} href={href}>
            <i className="toolTile" data-tool={id}>
              <Icon aria-hidden />
            </i>
            <div>
              <span>{before}</span>
              <strong>{after}</strong>
            </div>
            <ArrowRight size={19} aria-hidden />
          </a>
        ))}
      </div>
    </section>
  );
}
