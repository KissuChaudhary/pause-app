import Image from "next/image";
import { Scene, NativeScreen } from "./film/Scene";
import { tools } from "./film/frames";
import { PillarIntro } from "./PillarIntro";
import { Check, FolderOpen } from "lucide-react";
import { AppIcon, Brand } from "./Marks";
import coast from "../public/coast.png";
import valley from "../public/valley.png";

function DeskStack() {
  return (
    <div className="art coast" data-film="">
      <NativeScreen tool={tools.workspaces} />
      <Image src={coast} alt="" fill sizes="(max-width:800px) 100vw, 1150px" />
      <div className="shelf">
        {["Storefront", "Client proposal", "Field notes"].map((name, i) => (
          <div className="ticket" key={name}>
            <Brand />
            <strong>{name}</strong>
            <span>
              {[
                [0, 1, 2],
                [4, 1],
                [6, 2],
              ][i].map((id) => (
                <AppIcon key={id} id={id} />
              ))}
            </span>
            <small>
              {
                [
                  "Review the checkout flow",
                  "Send the revised estimate",
                  "Choose three cover photos",
                ][i]
              }
            </small>
          </div>
        ))}
      </div>
    </div>
  );
}

function Tomorrow() {
  return (
    <div className="art tomorrow">
      <Image fill src={valley} alt="" sizes="(max-width:800px) 100vw,640px" />
      <div className="locations">
        <div>
          <FolderOpen size={19} /> Product launch
        </div>
        {["Checkout.tsx", "Brand assets", "Store preview"].map((name, i) => (
          <span key={name}>
            <AppIcon id={[0, 6, 1][i]} />
            {name}
            {i === 0 ? <small>Changed</small> : <Check size={17} />}
          </span>
        ))}
      </div>
    </div>
  );
}

export function Features() {
  return (
    <section id="workspaces" className="wrap features">
      <div id="features">
        <PillarIntro
          index={0}
          title={
            <>
              A back button <br />
              for <span>your work.</span>
            </>
          }
        >
          When a quick question turns into a second project, park the first one.
          Keep chat open, leave a next step and pick up right where you left
          off.
        </PillarIntro>
      </div>
      <Scene tool={tools.workspaces}>
        <DeskStack />
      </Scene>
      <div className="pair">
        <Scene tool={tools.developers} />
        <Scene tool={tools.switch} />
      </div>
      <div className="tomorrowRow">
        <Tomorrow />
        <article>
          <h3>Leave a starting point for tomorrow.</h3>
          <p>
            Leave yourself a note like “Finish the checkout animation.” Attach
            the files you’ll need and click <strong>Keep for later</strong>.
          </p>
          <p>
            After you resume, find your note and file links under
            <strong> Saved for later</strong>. If a file changed, Midstep flags
            it before you reopen it.
          </p>
          <p>
            Restarted Windows? Open History to choose which apps and files to
            reopen. Save your edits before you quit.
          </p>
        </article>
      </div>
    </section>
  );
}
