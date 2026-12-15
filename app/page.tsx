import { Hero } from "../components/Hero";
import { Everyday } from "../components/Everyday";
import { Features } from "../components/Features";
import { Guide } from "../components/Guide";
import { Finale } from "../components/Finale";
export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <Everyday />
        <Features />
        <Guide />
      </main>
      <Finale />
    </>
  );
}
