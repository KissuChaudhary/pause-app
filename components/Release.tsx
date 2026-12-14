import { Windows } from "./Marks";

const version = "0.8.0";
const releases = "https://github.com/KissuChaudhary/pause-app/releases";
const file = `Pause-${version}-win-x64.zip`;
const download = `${releases}/download/v${version}/${file}`;

export function Release({ compact = false }: { compact?: boolean }) {
  return (
    <a
      className={compact ? "btn small" : "btn"}
      href={download}
      download={file}
      aria-label="Download Pause free for Windows 11 x64 (unsigned ZIP, 140 MB)"
    >
      <Windows />
      {compact ? "Get Pause free" : "Download free"}
    </a>
  );
}

export function ReleaseInfo() {
  return (
    <small className="releaseInfo">
      Windows 11 x64 · Unsigned ZIP · 140 MB ·{" "}
      <a href={`${releases}/tag/v${version}`}>v{version}</a>
    </small>
  );
}
