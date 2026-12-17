import { Windows } from "./Marks";

import { download, file, product, size, version } from "./releaseTarget";

export function Release({ compact = false }: { compact?: boolean }) {
  return (
    <a
      className={compact ? "btn small" : "btn"}
      href={download}
      download={file}
      aria-label={`Download ${product} installer free for Windows 11 x64 (unsigned EXE, ${size})`}
    >
      <Windows />
      {compact ? "Get Midstep free" : "Download free"}
    </a>
  );
}

export function ReleaseInfo() {
  return (
    <small className="releaseInfo">
      Windows 11 x64 · {product} {version}
    </small>
  );
}
