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

export function Everyday() {
  return (
    <section
      className="wrap features everyday"
      aria-label="More everyday tools"
    >
      <div className="pair">
        <article>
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
              <FolderClosed /> Launch <small>3 items</small>
            </div>
          </div>
          <h3>From Downloads to done.</h3>
          <p>
            Drop a photo on the notch to compress it. Bundle a folder into a
            ZIP. Keep the links and files you reuse together in a Shelf Space.
          </p>
          <Link href="/features#shelf">
            Explore the Shelf <ArrowUpRight size={17} />
          </Link>
        </article>
        <article>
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
                  <Copy /> Copy
                </span>
              </div>
            </div>
            <div className="answerKeys">
              <kbd>Ctrl</kbd>
              <kbd>Alt</kbd>
              <kbd>K</kbd>
            </div>
          </div>
          <h3>Skip the extra tab.</h3>
          <p>
            Work out a percentage, convert pixels to rem or find a good time to
            call Tokyo. Copy the answer and carry on typing.
          </p>
          <Link href="/features#commands">
            Explore Command Studio <ArrowUpRight size={17} />
          </Link>
        </article>
      </div>
      <Link href="/features" className="guideLink btn">
        Explore all features <ArrowUpRight size={18} />
      </Link>
    </section>
  );
}
