import { useRef, useState } from "react";
import { Layers, Play } from "lucide-react";
import { AppIcon } from "./Marks";

export function Edge({
  windows,
  note,
  resume,
}: {
  windows: number[];
  note: string;
  resume: () => void;
}) {
  const [open, setOpen] = useState(false);
  const grip = useRef<HTMLButtonElement>(null);
  const mouse = useRef(false);
  return (
    <div
      className="edge"
      onPointerEnter={(e) => {
        mouse.current = e.pointerType === "mouse";
        if (mouse.current) setOpen(true);
      }}
      onPointerLeave={(e) => {
        mouse.current = false;
        if (
          e.pointerType === "mouse" &&
          !e.currentTarget.querySelector(":focus-visible")
        )
          setOpen(false);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          grip.current?.focus();
          setOpen(false);
        }
      }}
    >
      <button
        ref={grip}
        className="grip"
        aria-expanded={open}
        aria-label="Preview parked project"
        onClick={(e) => setOpen(e.detail && mouse.current ? true : !open)}
      >
        <Layers size={16} />1
      </button>
      {open && (
        <div className="edgeCard">
          <strong>Product launch</strong>
          <p>{note || "Ready when you are."}</p>
          <div>
            {windows.map((id) => (
              <AppIcon key={id} id={id} />
            ))}
            <button onClick={resume}>
              <Play size={12} />
              Resume
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
