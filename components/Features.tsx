import Image from "next/image";
import { Check, Clock3, FolderOpen, MapPin } from "lucide-react";
import { AppIcon, Brand } from "./Marks";
import { TryDemo } from "./TryDemo";
import coast from "../public/coast.png";
import valley from "../public/valley.png";

function DeskStack() {
  return (
    <div className="art coast">
      <Image src={coast} alt="" fill sizes="(max-width:800px) 100vw, 1150px" />
      <div className="shelf">
        {["Product launch", "Client invoice", "Field notes"].map((name, i) => (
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
                  "Finish the checkout animation",
                  "Send the revised total",
                  "Choose three cover photos",
                ][i]
              }
            </small>
          </div>
        ))}
      </div>
      <div className="spine">
        <span />
        <span />
        <span />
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
function Build() {
  return (
    <div className="art process">
      <div className="alarmObject" />
      <div className="nudge">
        <div>
          <Clock3 size={19} />
          Product launch <small>Now</small>
        </div>
        <strong>Process ended</strong>
        <p>Check the build output.</p>
        <span>Snooze 15 min</span>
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
    <section id="features" className="wrap features">
      <div className="why">
        <h2>
          Alt + Tab finds a window.
          <br />
          Pause brings back <span>the project.</span>
        </h2>
        <p>
          Virtual desktops are handy when you’ve already split up your work. For
          a request that lands halfway through a task, pick the windows right
          where they are. Keep shared apps in reach.
        </p>
      </div>
      <DeskStack />
      <div className="stackText">
        <h3>Three interruptions deep?</h3>
        <p>
          Hover over the edge to see what’s parked. Resume one project beside
          your current windows, or choose Switch to review what to put away
          first.
        </p>
      </div>
      <div className="pair">
        <article>
          <Code />
          <h3>Remember the exact line.</h3>
          <p>
            Attach a link, folder or file to your project. The optional VS Code
            extension lets you copy a line and column to open again later.
          </p>
        </article>
        <article>
          <Build />
          <h3>Step away from a build.</h3>
          <p>
            Pick a running process. Pause nudges you when it ends so you can
            check the result. Or set a reminder for a time that suits you.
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
            Save your edits first. A checkpoint can’t recreate a closed tab or a
            running process.
          </p>
        </article>
      </div>
      <div className="examples" id="demo">
        <h2>Take a detour.</h2>
        <p>
          Try a different interruption in your browser. Your real desktop stays
          untouched.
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
