import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MousePointer2 } from "lucide-react";
import { Taskbar } from "../Desktop";
import { beats, type Beat } from "./frames";
import { Tile } from "./ToolDock";
import { SampleDemo } from "../notch/SampleDemo";
import ember from "../../public/ember.png";

function NativeScreen({ tool }: { tool: Beat }) {
  const [x, y] = tool.point;
  return (
    <div className="screenClip">
      <div
        className="nativeShot"
        style={{ "--x": x + "%", "--y": y + "%" } as CSSProperties}
      >
        {[tool.before, tool.after].map((file) => (
          <Image
            key={file}
            loading="eager"
            fetchPriority="low"
            unoptimized
            width={704}
            height={tool.height}
            src={"/notch/" + file + ".png"}
            alt=""
          />
        ))}
        <MousePointer2
          className="filmPointer"
          fill="#17171b"
          color="white"
          strokeWidth={1.6}
        />
      </div>
    </div>
  );
}

export function Scene() {
  return (
    <>
      <div className="cinema" aria-hidden>
        <div className="stageFrame">
          <div className="monitor">
            <Image
              src={ember}
              alt=""
              fill
              sizes="(max-width:800px) 95vw, 1080px"
            />
            <Taskbar icons={[0, 2, 3, 4, 5]} time="7:40 AM" />
          </div>
        </div>
      </div>
      {beats.map((tool, index) => (
        <article
          id={"scene-" + tool.id}
          className="chapter"
          key={tool.id}
          data-tool={tool.id}
          style={{ "--step": index + 1 } as CSSProperties}
        >
          <div className="cinema" aria-hidden>
            <div className="stageFrame">
              <NativeScreen tool={tool} />
              <Tile tool={tool} />
            </div>
          </div>
          <div className="caption">
            <small>
              <span>{String(index + 1).padStart(2, "0")}</span>
              {tool.name}
            </small>
            <h2>{tool.title}</h2>
            <p>{tool.body}</p>
            <div className="sceneActions">
              <SampleDemo tool={tool} />
              <Link href={"/features#" + tool.id}>
                Learn more <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </article>
      ))}
    </>
  );
}
