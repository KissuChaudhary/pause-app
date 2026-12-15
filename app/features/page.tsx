import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUp } from "lucide-react";
import { Brand } from "../../components/Marks";
import { Release, ReleaseInfo } from "../../components/Release";
import { Directory } from "../../components/catalog/Directory";
import "./directory.css";

export const metadata: Metadata = {
  title: "All features — Midstep for Windows",
  description:
    "Find every tool in the Midstep notch. Browse workspace switching, local PDF and image tools, calls, focus, clipboard, developer tools and Windows shortcuts.",
};
export default function FeaturesPage() {
  return (
    <main id="top" className="directory">
      <div className="directoryBanner">
        <header className="navbar wrap">
          <Link href="/" aria-label="Midstep home">
            <Brand />
          </Link>
          <nav>
            <Link href="/" className="featureNav">
              Overview
            </Link>
            <Link href="/#features">See it in action</Link>
            <Link href="/#answers">Questions</Link>
          </nav>
          <Release compact />
        </header>
        <div className="guideHeading">
          <h1>
            Inside the notch<span>.</span>
          </h1>
          <p>Every Midstep tool and where to find it.</p>
        </div>
      </div>
      <Directory />
      <div className="directoryEnd">
        <h2>
          Put Midstep to work<span>.</span>
        </h2>
        <div className="heroActions">
          <Release />
          <Link className="watch" href="/#features">
            See it in action
          </Link>
        </div>
        <ReleaseInfo />
        <div className="wrap endLinks">
          <Link href="/">
            <ArrowLeft size={16} />
            Overview
          </Link>
          <a href="#top">
            Back to top <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </main>
  );
}
