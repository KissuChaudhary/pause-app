"use client";
import { useRef, useState } from "react";
import { MousePointer2, X } from "lucide-react";
import Demo from "./Demo";
export function TryDemo({
  index = 0,
  secondary = false,
  label = "Try it live",
}: {
  index?: number;
  secondary?: boolean;
  label?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [open, set] = useState(false);
  return (
    <>
      <button
        className={secondary ? "watch" : "btn"}
        onClick={() => {
          set(true);
          ref.current?.showModal();
        }}
      >
        <MousePointer2 size={18} fill="currentColor" />
        {label}
      </button>
      <dialog
        className="playground"
        ref={ref}
        aria-label="Try Midstep in your browser"
        onClose={() => set(false)}
        onClick={(e) => {
          if (e.target === ref.current) ref.current.close();
        }}
      >
        <button
          className="closeDemo"
          aria-label="Close demo"
          onClick={() => ref.current?.close()}
        >
          <X size={20} />
        </button>
        {open && <Demo index={index} />}
      </dialog>
    </>
  );
}
