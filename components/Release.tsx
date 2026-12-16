import Link from "next/link";
import { Windows } from "./Marks";

import {
  checksums, download, file, portableDownload, portableFile, product, version,
} from "./releaseTarget";

export function Release({ compact = false }: { compact?: boolean }) {
  return (
    <a
      className={compact ? "btn small" : "btn"}
      href={download}
      download={file}
      aria-label={`Download ${product} installer free for Windows 11 x64 (unsigned EXE, 73 MB)`}
    >
      <Windows />
      {compact ? "Get Midstep free" : "Download free"}
    </a>
  );
}

export function ReleaseInfo() {
  return (
    <small className="releaseInfo">
      Windows 11 x64 · {product} {version} · Unsigned EXE, 73 MB ·{" "}
      <a href={portableDownload} download={portableFile}>
        Portable ZIP
      </a>{" "}
      · <a href={checksums}>v{version}</a> ·{" "}
      <Link href="/#install">Why unsigned?</Link>
    </small>
  );
}
