import { NotchPeek } from "./film/NotchPeek";
import {
  ArrowRight,
  Files,
  ScanText,
  FolderDown,
  Layers,
  Terminal,
  Calculator,
} from "lucide-react";
const comparisons = [
  [
    Layers,
    "workspaces",
    "Clearing windows for a call",
    "Park a workspace in Meeting Mode",
  ],
  [
    Terminal,
    "developers",
    "Checking the terminal again",
    "Get Claude Code, Codex and build alerts",
  ],
  [
    Files,
    "pdf",
    "Uploading two PDFs to a website",
    "Merge them locally in PDF Studio",
  ],
  [
    ScanText,
    "capture",
    "Opening an editor after a snip",
    "Blur, copy text or pin the shot",
  ],
  [
    FolderDown,
    "shelf",
    "Digging through Downloads",
    "Catch new files on the Shelf",
  ],
  [
    Calculator,
    "calculator",
    "Looking up math, time zones or colors",
    "Ask Command Studio",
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
        {comparisons.map(([Icon, id, before, after]) => (
          <a key={id} href={"#show-" + id}>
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
