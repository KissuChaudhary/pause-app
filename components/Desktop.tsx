import Image from "next/image";
import { ProjectArt } from "./ProjectArt";
import type { Project } from "./projects";
import {
  Wifi,
  Volume2,
  BatteryFull,
  Search,
  X,
  Minus,
  Square,
  ArrowUpRight,
} from "lucide-react";
import { AppIcon, Windows } from "./Marks";
import valley from "../public/valley.png";
import ember from "../public/ember.png";
function ChromeBar({ id, title }: { id: number; title: string }) {
  return (
    <div className="chromeBar">
      <AppIcon id={id} />
      {title}
      <Minus />
      <Square />
      <X />
    </div>
  );
}
type SceneProps = {
  project: Project;
  step: number;
  selected: number[];
  parked: number[];
  film?: boolean;
};
export function Desktop({ project, step, selected, parked, film }: SceneProps) {
  const interruption = step === 1 || step === 2;
  function away(id: number) {
    if (step === 0) return id >= 4;
    return interruption ? selected.includes(id) : parked.includes(id);
  }
  return (
    <div aria-hidden="true" className="wallpaper">
      <Image
        alt=""
        src={ember}
        fill
        sizes="(max-width: 1280px) 96vw, 1200px"
        quality={75}
      />
      <div className="desktopWindows" data-interruption={interruption}>
        {project.task !== "checkout" ? (
          <ProjectArt project={project} away={away} />
        ) : (
          <>
            <div className="paper pane" data-away={away(4)}>
              <ChromeBar id={4} title="Invoice.pdf" />
              <div>
                FIELD STUDIO <b>№ 026</b>
                <h3>Invoice</h3>
                <small>Valley · Storefront design</small>
                <hr />
                Design system <b>$980</b>
                <hr />
                Development <b>$620</b>
                <hr />
                <strong>
                  Total due <b>$1,600</b>
                </strong>
              </div>
            </div>
            <div className="portal pane" data-away={away(5)}>
              <ChromeBar id={1} title="Client portal" />
              <div>
                <span>Client portal</span>
                <h3>Good morning, Mia</h3>
                {["Valley", "Studio North", "Casa Forma"].map((n) => (
                  <p key={n}>
                    {n}
                    <ArrowUpRight size={15} />
                  </p>
                ))}
              </div>
            </div>

            <div className="pane website" data-away={away(1)}>
              <ChromeBar id={1} title="Valley — Spring collection" />
              <div className="address">‹　 ›　 ⟳　　 localhost:3000</div>
              <div className="valley">
                <Image src={valley} alt="" fill sizes="480px" />
                <strong>
                  Valley<sup>®</sup>
                </strong>
                <span>Spring collection &nbsp; ↗</span>
              </div>
            </div>
            <div className="pane editor" data-away={away(0)}>
              <ChromeBar id={0} title="Checkout.tsx — Valley" />
              <div className="editorBody">
                <label>TS &nbsp; Checkout.tsx　 ×</label>
                {[
                  "import { motion } from 'motion/react'",
                  "",
                  "export function Checkout() {",
                  "  const [open, setOpen] = useState(false)",
                  "",
                  "  return (",
                  "    <motion.div",
                  "      initial={{ opacity: 0, y: 16 }}",
                  "      animate={{ opacity: 1, y: 0 }}",
                  "      transition={{ duration: 0.25 }}",
                  "    >",
                  "      <Cart />",
                  "    </motion.div>",
                  "  )",
                  "}",
                ].map((line, i) => (
                  <div key={i}>
                    <i>{i + 1}</i>
                    {line}
                  </div>
                ))}
                <hr />
                <b>TERMINAL</b>
                <p>✓ Ready in 324 ms</p>
              </div>
            </div>
            <div className="pane design" data-away={away(2)}>
              <ChromeBar id={2} title="Storefront" />
              <div>
                <i />
                <i />
                <i />
              </div>
            </div>
            <div className="pane chat" data-away={away(3)}>
              <AppIcon id={3} />
              <div>
                <strong>Client chat</strong>
                <span>
                  {film ? (
                    <>
                      <span className="requestText">
                        Could you send my invoice?
                      </span>
                      <span className="thanksText">
                        Thanks for the quick reply!
                      </span>
                    </>
                  ) : step === 0 ? (
                    "Could you send my invoice?"
                  ) : step === 3 ? (
                    "Thanks for the quick reply!"
                  ) : (
                    "I’ll need it for the meeting."
                  )}
                </span>
              </div>
            </div>
          </>
        )}
      </div>
      <div className="taskbar">
        <Windows />
        <Search />
        {Array.from(new Set([6, 1, ...project.icons])).map((id) => (
          <AppIcon key={id} id={id} />
        ))}
        <span className="mark">
          <i />
          <i />
        </span>
        <aside>
          <Wifi />
          <Volume2 />
          <BatteryFull />
          {film ? (
            <>
              <span className="requestText">9:41 AM</span>
              <span className="thanksText">10:02 AM</span>
            </>
          ) : (
            "9:41 AM"
          )}
        </aside>
      </div>
    </div>
  );
}
