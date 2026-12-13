"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeftRight, Check, CornerDownLeft, RotateCcw } from "lucide-react";
import { AppIcon, Brand } from "./Marks";
import valley from "../public/valley.png";

function ProjectWindows() {
  return (
    <div className="fan" aria-hidden="true">
      <div className="sheet sheetEditor">
        <div>
          <AppIcon id={0} /> Checkout.tsx
        </div>
        <pre>
          <b>export function</b> Checkout() &#123;{"\n"} <b>return</b> ({"\n"}{" "}
          &lt;<i>motion.div</i>
          {"\n"} initial=&#123;&#123; y: 16 &#125;&#125;{"\n"}{" "}
          animate=&#123;&#123; y: 0 &#125;&#125;{"\n"}{" "}
          transition=&#123;spring&#125;{"\n"} &gt;{"\n"} &lt;<i>Cart</i> /&gt;
        </pre>
      </div>
      <div className="sheet sheetDesign">
        <div>
          <AppIcon id={2} /> Brand kit
        </div>
        <div className="poster">
          <span>V</span>
          <strong>Valley</strong>
        </div>
      </div>
      <div className="sheet sheetSite">
        <div>
          <AppIcon id={1} /> Valley · Store
        </div>
        <Image alt="" src={valley} sizes="270px" loading="eager" fill />
        <strong>
          Valley<sup>®</sup>
        </strong>
      </div>
    </div>
  );
}

const rows = [
  { name: "Invoice.pdf", id: 4 },
  { name: "Client portal", id: 1 },
  { name: "Chat", id: 3 },
];
export function QuickReturn() {
  const [back, setBack] = useState(false);
  const [selected, setSelected] = useState([4, 1]);
  const n = selected.length;
  const left = rows.filter((r) => !selected.includes(r.id));
  const result =
    n === 0
      ? "All current windows stayed open."
      : n === 3
        ? "All three windows were parked."
        : left.length === 1
          ? left[0].name + " stayed open."
          : "The other windows stayed open.";
  return (
    <div
      className="quick"
      data-back={back}
      aria-label="Sample return after a client call"
      role="group"
    >
      <ProjectWindows />
      <div className="quickPanel">
        <div className="quickBar">
          <Brand />
          <small>{back ? "Just resumed" : "20 min away"}</small>
        </div>
        <div className="quickTitle">
          <strong>{back ? "Checkout is back" : "Back to checkout"}</strong>
          <span>
            {[0, 2, 1].map((id) => (
              <AppIcon id={id} key={id} />
            ))}
          </span>
        </div>
        <div className="quickNote">Finish the checkout animation</div>
        <div className="during" inert={back}>
          <div className="callLabel">During the client call</div>
          {rows.map(({ name, id }) => {
            const active = selected.includes(id);
            return (
              <button
                key={id}
                aria-pressed={active}
                onClick={() =>
                  setSelected(
                    active
                      ? selected.filter((x) => x !== id)
                      : [...selected, id],
                  )
                }
              >
                <AppIcon id={id} />
                {name}
                <small>
                  {active ? (id === 3 ? "Pause" : "New") : "Keep open"}
                </small>
                <span>{active && <Check size={11} strokeWidth={3} />}</span>
              </button>
            );
          })}
        </div>
        <div className="quickResult" role="status">
          {back && "Three windows restored. " + result}
        </div>
        <button className="switchBack" onClick={() => setBack(!back)}>
          {back ? (
            <>
              <RotateCcw size={14} /> Replay switch
            </>
          ) : (
            <>
              <ArrowLeftRight size={16} />
              {n ? "Pause " + n + " & return" : "Resume only"}
              <CornerDownLeft size={14} />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
