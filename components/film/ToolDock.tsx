import { Files, Layers, Mic, Pipette, ScanText } from "lucide-react";
import { beats, type Beat } from "./frames";

export function Tile({ tool }: { tool: Beat }) {
  const Icon = {
    capture: ScanText,
    pdf: Files,
    audio: Mic,
    commands: Pipette,
    workspaces: Layers,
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
      {beats.map((tool) => (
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
