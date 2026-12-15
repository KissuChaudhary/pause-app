import {
  ArrowUpRight,
  FileArchive,
  FolderClosed,
  Search,
  Copy,
  Image as Photo,
  Globe,
} from "lucide-react";
import Link from "next/link";
import { Scene } from "./film/Scene";
import { tools } from "./film/frames";
import { PillarIntro } from "./PillarIntro";

function Shelf() {
  return (
    <article className="wideStory" id="show-shelf">
      <div className="art dropArt" aria-hidden>
        <div className="dropFile">
          <FileArchive />
          Launch.zip
        </div>
        <div className="dropFile">
          <Photo />
          Cover.png
        </div>
        <div className="dropFile">
          <Globe />
          Brief
        </div>
        <div className="shelfLip">
          <FolderClosed />
          Launch <small>3 items</small>
        </div>
      </div>
      <div className="sceneBody">
        <h3>From Downloads to done.</h3>
        <p>
          Catch a download and drag it into your next message. Keep links,
          images and folders together in a Shelf Space.
        </p>
        <p>
          Compress a photo, strip its metadata or zip the whole folder. Turn a
          clip into a GIF with the optional Media Pack.
        </p>
        <div className="sceneActions">
          <Link href="/features#shelf">
            Explore the Shelf <ArrowUpRight size={16} />
          </Link>
          <Link href="/features#files">
            File tools <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </article>
  );
}

function Answers() {
  return (
    <article className="wideStory" id="show-calculator">
      <div className="art answerArt" aria-hidden>
        <div className="answerPane">
          <div>
            <Search />
            18% of 3500
            <i />
          </div>
          <div>
            <strong>630</strong>
            <span>
              <Copy />
              Copy
            </span>
          </div>
        </div>
        <div className="answerKeys">
          <kbd>Ctrl</kbd>
          <kbd>Alt</kbd>
          <kbd>K</kbd>
        </div>
      </div>
      <div className="sceneBody">
        <h3>Skip the extra tab.</h3>
        <p>
          Work out a percentage, convert pixels to rem or find a good time to
          call Tokyo. Copy the answer and carry on typing.
        </p>
        <p>
          Running a local project? Find a development server by name or port,
          open it, copy the URL or stop it.
        </p>
        <div className="sceneActions">
          <Link href="/features#commands">
            Explore Command Studio <ArrowUpRight size={16} />
          </Link>
          <Link href="/features#developers">
            Dev Ports <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </article>
  );
}

export function Everyday() {
  return (
    <>
      <section className="wrap features files" id="files">
        <PillarIntro
          index={1}
          title={
            <>
              Drop it in. <span>Drag it out.</span>
            </>
          }
        >
          Fix a screenshot, combine PDFs or shrink an attachment right at the
          top of your screen. Your files stay on your PC.
        </PillarIntro>
        <div className="pair">
          <Scene tool={tools.pdf} />
          <Scene tool={tools.capture} />
        </div>
        <Shelf />
      </section>
      <section className="wrap features controls" id="controls">
        <PillarIntro
          index={2}
          title={
            <>
              Stay in <span>your window.</span>
            </>
          }
        >
          Get an answer, pull up a clip or check your mic while the app you’re
          working in stays in front.
        </PillarIntro>
        <Answers />
        <div className="pair">
          <Scene tool={tools.audio} />
          <Scene tool={tools.commands} />
        </div>
      </section>
    </>
  );
}
