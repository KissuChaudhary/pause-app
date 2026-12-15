import {
  MessageCircle,
  FileText,
  FolderClosed,
  Globe,
  Terminal,
  NotebookPen,
  CalendarDays,
  Video,
} from "lucide-react";

export function Mark() {
  return (
    <span className="mark" aria-hidden="true">
      <i />
      <i />
    </span>
  );
}
export function Brand() {
  return (
    <span className="brand">
      <Mark />
      Midstep
    </span>
  );
}
export function Windows() {
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="currentColor"
    >
      <path d="M0 0h7.5v7.5H0zm8.5 0H16v7.5H8.5zM0 8.5h7.5V16H0zm8.5 0H16V16H8.5z" />
    </svg>
  );
}
export function AppIcon({ id }: { id: number }) {
  const Glyph = [
    MessageCircle,
    FileText,
    Globe,
    FolderClosed,
    Terminal,
    NotebookPen,
    CalendarDays,
    Video,
  ][id - 3];
  return (
    <span className={"appIcon app" + id} aria-hidden="true">
      {id === 0 ? (
        <svg viewBox="0 0 32 32">
          <path
            fill="#249be5"
            d="M23 1 10 13 4 8 1 10v12l3 2 6-5 13 12 8-4V5z"
          />
          <path fill="#134e73" d="m5 13 3 3-3 3zm9 3 9-7v14z" />
          <path fill="#71caff" d="M23 1v30l8-4V5z" />
        </svg>
      ) : id === 1 ? (
        <i />
      ) : id === 2 ? (
        <svg viewBox="0 0 24 32">
          <path d="M12 1H7a5 5 0 0 0 0 10h5z" fill="#fc4e26" />
          <path d="M12 1h5a5 5 0 0 1 0 10h-5z" fill="#ff8976" />
          <path d="M12 11H7a5 5 0 0 0 0 10h5z" fill="#b175ed" />
          <circle cx="17" cy="16" r="5" fill="#49cfff" />
          <path d="M12 21H7a5 5 0 1 0 5 5z" fill="#13d296" />
        </svg>
      ) : (
        <Glyph size="90%" fill={id === 6 ? "currentColor" : "none"} />
      )}
    </span>
  );
}
