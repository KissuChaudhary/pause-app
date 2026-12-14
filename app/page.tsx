import { Hero } from "../components/Hero";
import { Features } from "../components/Features";
import { Guide } from "../components/Guide";
import { Finale } from "../components/Finale";
export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <Features />
        <Guide />
      </main>
      <Finale />
    </>
  );
}
