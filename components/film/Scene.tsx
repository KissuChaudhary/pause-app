import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MousePointer2 } from "lucide-react";
import { SampleDemo } from "../notch/SampleDemo";
import type { Beat } from "./frames";
import { Tile } from "./ToolDock";
import { Taskbar } from "../Desktop";
import ember from "../../public/ember.png";

export function NativeScreen({ tool }: { tool: Beat }) {
  const [x, y] = "point" in tool ? tool.point : [0, 0];
  return (
    <div
      className="nativeShot"
      aria-hidden
      style={{ "--x": x + "%", "--y": y + "%" } as CSSProperties}
    >
      {[tool.before, tool.after].map((file) => (
        <Image
          key={file}
          unoptimized
          width={704}
          height={tool.height}
          src={"/notch/" + file + ".png"}
          alt=""
        />
      ))}
      {"point" in tool && (
        <MousePointer2
          className="filmPointer"
          fill="#17171b"
          color="white"
          strokeWidth={1.6}
        />
      )}
    </div>
  );
}

export function Scene({
  tool,
  children,
  wide,
}: {
  tool: Beat;
  children?: ReactNode;
  wide?: boolean;
}) {
  return (
    <article
      className={wide ? "chapter wideStory" : "chapter"}
      id={"show-" + tool.id}
      data-tool={tool.id}
    >
      {children ?? (
        <div className="art screenArt" data-film="">
          <Image src={ember} alt="" fill sizes="(max-width:900px) 90vw,560px" />
          <NativeScreen tool={tool} />
          <Taskbar icons={[0, 2, 3, 4, 5]} />
          <Tile tool={tool} />
        </div>
      )}
      <div className="sceneBody">
        <h3>{tool.title}</h3>
        <p>{tool.body}</p>
        <div className="sceneActions">
          <SampleDemo tool={tool} />
          <Link href={"/features#" + ("more" in tool ? tool.more : tool.id)}>
            {tool.id === "developers"
              ? "Agent alerts & Dev Ports"
              : "Learn more"}
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </article>
  );
}
