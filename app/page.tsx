import { Brand } from "../components/Marks";
import { Release } from "../components/Release";
import { Hero } from "../components/Hero";
import { Studio } from "../components/Studio";
import { Guide } from "../components/Guide";
import { Appearance } from "../components/Appearance";

export default function Home() {
  return (
    <>
      <header className="wrap navbar" id="top">
        <a href="#top" aria-label="Pause home">
          <Brand />
        </a>
        <nav aria-label="Main">
          <a href="#demo">Live demo</a>
          <a href="#inside">Features</a>
          <a href="#themes">Themes</a>
          <a href="#compare">Compare</a>
          <a href="#faq">FAQ</a>
        </nav>
        <Release compact />
      </header>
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
