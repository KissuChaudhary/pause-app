import type { CSSProperties } from "react";
import { ArrowLeftRight, Check, Pause } from "lucide-react";
import { Desktop } from "../Desktop";
import { projects } from "../projects";
import { AppIcon, Brand } from "../Marks";
import { beats } from "./frames";

export function ProjectChip() {
  return (
    <div className="projectChip" aria-hidden="true">
      <div className="chipInner">
        <div className="miniApps">
          {[0, 1, 2].map((i) => (
            <AppIcon key={i} id={i} />
          ))}
        </div>
        <span>
          Product launch<small>3 windows</small>
        </span>
        <b>
          <Pause fill="currentColor" size={18} />
        </b>
      </div>
    </div>
  );
}

function Selection({ review = false }: { review?: boolean }) {
  const items = review ? [4, 5, 3] : [0, 1, 2, 3];
  return (
    <div className={review ? "selection review" : "selection choosing"}>
      <Brand />
      <strong>
        {review ? "Return to Product launch" : "Choose what to pause"}
      </strong>
      {items.map((i) => (
        <div key={i} className="selectionRow">
          <AppIcon id={i === 5 ? 1 : i} />
          {projects[0].apps[i]}
          <small>{i === 3 ? "Keep open" : review ? "New" : ""}</small>
          <i>{i !== 3 && <Check size={12} strokeWidth={3} />}</i>
        </div>
      ))}
      <div className="memo">{projects[0].note}</div>
      <b>
        {review ? (
          <>
            <ArrowLeftRight size={15} />
            Pause 2 &amp; return
          </>
        ) : (
          <>
            <Pause size={15} />
            Pause 3 windows
          </>
        )}
      </b>
    </div>
  );
}

export function Scene() {
  return (
    <>
      <div className="cinema" aria-hidden="true">
        <div className="stageFrame">
          <div className="monitor">
            <Desktop
              film
              project={projects[0]}
              step={0}
              selected={[]}
              parked={[]}
            />
            <div className="spine">
              <span />
              <span />
              <span />
            </div>
            <Selection />
            <Selection review />
            <div className="nextUp">
              <Check size={19} /> {projects[0].note}
            </div>
          </div>
          <div className="accentProp bubble" />
          <div className="accentProp folder" />
          <div className="accentProp alarm" />
          <div className="accentProp keycap" />
        </div>
      </div>
      <div className="captions">
        {beats.map(([key, title, body], index) => (
          <section key={title} style={{ "--order": index } as CSSProperties}>
            <small>{key}</small>
            <h2>{title}</h2>
            <p>{body}</p>
          </section>
        ))}
      </div>
      <div className="meter" aria-hidden="true">
        <i />
      </div>
    </>
  );
}
