import {
  Terminal,
  Files,
  Layers,
  Mic,
  Pipette,
  ScanText,
  Hand,
  ArrowLeftRight,
} from "lucide-react";
import { dock, type Beat } from "./frames";

export function Tile({ tool }: { tool: Beat }) {
  const Icon = {
    capture: ScanText,
    pdf: Files,
    audio: Mic,
    developers: Terminal,
    commands: Pipette,
    workspaces: Layers,
    switch: ArrowLeftRight,
  }[tool.id];
  return (
    <i aria-hidden className="toolTile" data-tool={tool.id}>
      <Icon strokeWidth={1.85} />
    </i>
  );
}

export function ToolDock() {
  return (
    <div
      className="toolDock"
      role="group"
      aria-label="Jump to a tool in the scroll tour"
    >
      <a href="#catch" aria-label="See Catch">
        <i aria-hidden className="toolTile" data-tool="shelf">
          <Hand strokeWidth={1.85} />
        </i>
        <span aria-hidden>Catch</span>
      </a>
      {dock.map((tool) => (
        <a
          key={tool.id}
          href={"#show-" + tool.id}
          aria-label={"See " + tool.label}
        >
          <Tile tool={tool} />
          <span aria-hidden>{tool.label}</span>
        </a>
      ))}
    </div>
  );
}
