import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MousePointer2 } from "lucide-react";
import peek from "../../public/notch/peek-focus.png";
import styles from "./NotchPeek.module.css";

export function NotchPeek() {
  return (
    <div className={styles.tour} data-film="">
      <div className={styles.screen}>
        <Image
          src={peek}
          alt="A 15-minute timer above the Work, Focus, Media, Cues and Shelf shortcuts"
          unoptimized
        />
        <MousePointer2 aria-hidden fill="#17171b" strokeWidth={1.6} />
      </div>
      <div>
        <h3>Peek. Pull. Let go.</h3>
        <p>
          Hover or hold to check your timer. Pull down and release over Work to
          see your projects. Want the notch to stay open? Give it a click.
        </p>
        <Link href="/features#settings">
          Explore notch controls <ArrowUpRight size={16} aria-hidden />
        </Link>
      </div>
    </div>
  );
}
