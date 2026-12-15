import { SlidersHorizontal, HardDrive, PackageOpen } from "lucide-react";

export function Local() {
  return (
    <section className="wrap local">
      <h2>
        Lightweight by design.
        <br />
        <span>Yours to strip down.</span>
      </h2>
      <div>
        <article>
          <SlidersHorizontal />
          <h3>Keep what you use.</h3>
          <p>
            Switch mic radar, cues, clipboard history and file alerts on or off.
            Dock the notch or float it as an Island.
          </p>
        </article>
        <article>
          <PackageOpen />
          <h3>Heavy tools are opt-in.</h3>
          <p>
            Install the free qpdf pack for PDF tools or FFmpeg for GIFs.
            Download either one from Settings when you need it.
          </p>
        </article>
        <article>
          <HardDrive />
          <h3>It stays on your PC.</h3>
          <p>
            OCR, redaction and PDF tools process files locally. Clipboard
            history is off by default. Midstep sends no usage telemetry.
          </p>
        </article>
      </div>
    </section>
  );
}
