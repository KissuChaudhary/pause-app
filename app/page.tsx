import { Brand } from "../components/Marks";

import { Hero } from "../components/Hero";
import { Studio } from "../components/Studio";
import { Guide } from "../components/Guide";
import { Appearance } from "../components/Appearance";

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <Studio />
        <Appearance />
        <Guide />
      </main>
      <footer className="wrap">
        <a href="#top">
          <Brand />
        </a>
        <span>© 2026 Pause</span>
        <a href="#faq">Questions</a>
        <a href="#top">Back to top ↑</a>
      </footer>
    </>
  );
}
