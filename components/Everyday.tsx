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
import { CatchDemo } from "./updates/CatchDemo";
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
          Catch a download and drag it into your next message. Copied an image?
          Paste it on the Shelf with Ctrl + V and drag it out as a file. Keep
          links, images and folders together in a Shelf Space.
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
        <article className="wideStory catchStory" id="catch">
          <CatchDemo />
          <div className="sceneBody">
            <span className="catchFlag">Catch · Try the sample</span>
            <h3>Give a file a shake.</h3>
            <p>
              A proposal in Downloads. A cover in Pictures. Start dragging
              either one and shake the pointer. Catch opens right beside it.
              Drop in the other file and drag both into your email.
            </p>
            <p>
              Shake the sample cards here. On your PC, it works the same way
              from Explorer, and the originals stay where they are.
            </p>
            <div className="sceneActions">
              <Link href="/whats-new">
                Try Midstep <ArrowUpRight size={16} />
              </Link>
              <Link href="/features#shelf">
                How Catch works <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </article>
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
        <Scene tool={tools.audio} wide />
      </section>
    </>
  );
}
