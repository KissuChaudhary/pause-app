import Link from "next/link";
import { Windows } from "./Marks";

const version = "0.1";
const releases = "https://github.com/KissuChaudhary/pause-app/releases";
const file = `Pause-${version}-Setup.exe`;
const portableFile = `Pause-${version}-win-x64.zip`;
const download = `${releases}/download/v${version}/${file}`;
const portableDownload = `${releases}/download/v${version}/${portableFile}`;

export function Release({ compact = false }: { compact?: boolean }) {
  return (
    <a
      className={compact ? "btn small" : "btn"}
      href={download}
      download={file}
      aria-label="Download Pause installer free for Windows 11 x64 (unsigned EXE, 73 MB)"
    >
      <Windows />
      {compact ? "Get Midstep free" : "Download free"}
    </a>
  );
}

export function ReleaseInfo() {
  return (
    <small className="releaseInfo">
      Windows 11 x64 · Pause 0.1 · Unsigned EXE, 73 MB ·{" "}
      <a href={portableDownload} download={portableFile}>
        Portable ZIP
      </a>{" "}
      · <a href={`${releases}/tag/v${version}`}>v{version}</a> ·{" "}
      <Link href="/#install">Why unsigned?</Link>
    </small>
  );
}
