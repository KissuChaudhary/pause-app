import Image from "next/image";
import { Scene, NativeScreen } from "./film/Scene";
import { tools } from "./film/frames";
import { PillarIntro } from "./PillarIntro";
import { Check, FolderOpen, MapPin } from "lucide-react";
import { AppIcon, Brand } from "./Marks";
import { TryDemo } from "./TryDemo";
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

function Code() {
  return (
    <div className="art source">
      <div className="codeSheet">
        <div>
          <AppIcon id={0} /> Checkout.tsx
        </div>
        <pre>
          {"40   <motion.div\n41     initial={{ opacity: 0 }}\n"}
          <b>42 animate=&#123;&#123; opacity: 1 &#125;&#125;</b>
          {"\n43     exit={{ opacity: 0 }}\n44   >"}
        </pre>
      </div>
      <span className="locator">
        <MapPin size={19} />
        Line 42, column 5
      </span>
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
        <article>
          <Code />
          <h3>Remember the exact line.</h3>
          <p>
            Attach a link, folder or file to your project. The optional VS Code
            extension lets you copy a line and column to open again later.
          </p>
        </article>
      </div>
      <div className="tomorrowRow">
        <Tomorrow />
        <article>
          <h3>Leave a starting point for tomorrow.</h3>
          <p>
            Save a checkpoint before shutdown. Next time, review the files,
            folders and links you attached. Pause flags files whose size or
            timestamp changed.
          </p>
          <p>
            Set a focus timer to return to the project, or leave a cue that
            appears when you reopen a folder.
          </p>
          <p>
            Save your edits first. A checkpoint can’t recreate a closed tab or a
            running process.
          </p>
        </article>
      </div>
      <div className="examples" id="demo">
        <h2>Take a detour.</h2>
        <p>
          See which windows Pause suggests when you switch back. Your real
          desktop stays untouched.
        </p>
        <div>
          <TryDemo label="Checkout" />
          <TryDemo index={1} label="Logo design" />
          <TryDemo index={2} label="Research" />
        </div>
      </div>
    </section>
  );
}
