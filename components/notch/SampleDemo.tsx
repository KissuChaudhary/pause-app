"use client";
import { useRef, useState } from "react";
import { MousePointer2, X } from "lucide-react";
import {
  Agent,
  Capture,
  Call,
  Documents,
  ColorStudio,
  Workspace,
} from "./Samples";
import type { Beat } from "../film/frames";

export function SampleDemo({ tool }: { tool: Beat }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const Pane = {
    developers: Agent,
    capture: Capture,
    pdf: Documents,
    audio: Call,
    commands: ColorStudio,
    workspaces: Workspace,
    switch: Workspace,
  }[tool.id];
  return (
    <>
      <button
        className="watch"
        aria-label={"Try " + tool.name}
        onClick={() => {
          setOpen(true);
          dialog.current?.showModal();
        }}
      >
        <MousePointer2 size={15} fill="currentColor" />
        Try it
      </button>
      <dialog
        className="sampleDialog"
        ref={dialog}
        aria-label={tool.name + " demo"}
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div className="sampleNotch">
          <div className="samplePane">{open && <Pane />}</div>
        </div>
        <div className="sampleBottom">
          Sample data only. Your desktop stays untouched.
          <button
            aria-label="Close demo"
            onClick={() => dialog.current?.close()}
          >
            <X size={18} />
          </button>
        </div>
      </dialog>
    </>
  );
}
