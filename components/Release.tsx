"use client";
import { useRef } from "react";
import { ArrowDownRight, X, Download } from "lucide-react";
import { Windows } from "./Marks";

const url = process.env.NEXT_PUBLIC_DOWNLOAD_URL;
export function Release({ compact = false }: { compact?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        className={compact ? "btn small" : "btn"}
        onClick={() => dialog.current?.showModal()}
      >
        {compact ? (
          <>
            {url ? "Get Pause" : "Windows preview"} <ArrowDownRight size={16} />
          </>
        ) : (
          <>
            <Windows />
            {url ? "Get Pause for Windows" : "Windows preview details"}
          </>
        )}
      </button>
      <dialog
        aria-labelledby={compact ? "navTitle" : "footTitle"}
        ref={dialog}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div className="modal">
          <button
            aria-label="Close"
            className="x"
            onClick={() => dialog.current?.close()}
          >
            <X size={18} />
          </button>
          <span className="eyebrow">
            <Windows /> Windows 11 · x64
          </span>
          <h2 id={compact ? "navTitle" : "footTitle"}>
            {url ? "Get the preview." : "In private preview."}
          </h2>
          {url ? (
            <>
              <p>
                Pause 0.8 is an unsigned portable preview. Extract the entire
                ZIP, then open Pause.exe. Quit any previous version first.
              </p>
              <a className="btn" href={url}>
                <Download size={18} />
                Download ZIP
              </a>
            </>
          ) : (
            <>
              <p>
                We’re testing Pause 0.8 before opening downloads. You can try
                the window-switching demo here. It leaves your real desktop
                alone.
              </p>
              <a
                className="btn"
                href="#demo"
                onClick={() => dialog.current?.close()}
              >
                Try the demo <ArrowDownRight size={18} />
              </a>
            </>
          )}
        </div>
      </dialog>
    </>
  );
}
