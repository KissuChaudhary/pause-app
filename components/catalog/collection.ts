import {
  Aperture,
  Calculator,
  AudioLines,
  ClipboardList,
  CodeXml,
  Files,
  FolderOpen,
  LayoutGrid,
  PanelsTopLeft,
  SlidersHorizontal,
  Timer,
  WandSparkles,
  type LucideIcon,
} from "lucide-react";

export type Group = {
  id: string;
  name: string;
  icon: LucideIcon;
  heading: string;
  path: string;
  items: [string, string][];
};

export const collection: Group[] = [
  {
    id: "workspaces",
    name: "Workspaces",
    icon: LayoutGrid,
    heading: "Pick up exactly where you paused.",
    path: "Workspaces  /  Ctrl + Alt + P",
    items: [
      [
        "Park windows together",
        "Pick the apps that belong together, including covered windows on your current desktop. Spread overlapping previews apart or switch back to Layout. Select all, clear the list or leave chat open.",
      ],
      [
        "Leave a next step",
        "Name the project and jot down the next thing to do. Set a reminder for later, tomorrow or a specific local time. Editing the card keeps the windows in place.",
      ],
      [
        "Review a switch",
        "Ctrl + Alt + R suggests windows that appeared while you were away. Adjust the selection, then switch back. Work through several interruptions in reverse order.",
      ],
      [
        "Resume just one project",
        "Open the notch with Ctrl + Alt + D. Resume a group in its previous layout alongside the apps you have open. Restoring a window yourself releases it from the group.",
      ],
      [
        "Undo and bring back all",
        "Undo the last supported action from the tray or use Ctrl + Alt + Shift + R to restore all available groups. Removing a card leaves its apps running.",
      ],
    ],
  },
  {
    id: "capture",
    name: "Screenshots",
    icon: Aperture,
    heading: "From snip to send.",
    path: "Shelf  /  Screenshots  /  Win + Shift + S",
    items: [
      [
        "Catch a screenshot",
        "Start a snip in Pause or use Windows Snipping Tool. When the screenshot saves, a thumbnail appears in the notch. Hover to keep it there or drag it into another app.",
      ],
      [
        "Copy text offline",
        "Extract text from an image with local OCR. Copy the words straight into a message or document without retyping them.",
      ],
      [
        "Redact a copy",
        "Draw over a detail and preview the pixelation. Undo the last area, copy the edited image, save a copy or pin it. The original file stays intact.",
      ],
      [
        "Pin a floating reference",
        "Keep an image above other windows, drag to move it and scroll to change opacity. Copy the image or text, drag the PNG into another app, then double-click or press Escape to dismiss.",
      ],
      [
        "Find a recent snip",
        "Page through the thumbnail strip with the wheel or page controls. A badge counts new captures and downloads until you open the Shelf.",
      ],
    ],
  },
  {
    id: "shelf",
    name: "Shelf & Spaces",
    icon: FolderOpen,
    heading: "A place to put things between apps.",
    path: "Shelf  /  Downloads or Shelf",
    items: [
      [
        "Catch a download",
        "Open a new download, copy it, show its folder or drag it straight into an email. Browse recent files, preview images, keep them on the Shelf or delete the download.",
      ],
      [
        "Drop files on the notch",
        "Hold a file over the notch to see actions for that file type. Keep files, folders, images, links and text together, then drag items out when you need them.",
      ],
      [
        "Make a Space",
        "Use a parked workspace as a Space or create your own project collection. Drop items into it, pin existing items or remove a pin. Resume a workspace to surface its pinned items.",
      ],
      [
        "Move between folders",
        "Open a file or folder, copy a folder path or open a terminal at that location. Save generated files to Downloads or find them again at the front of the Shelf.",
      ],
      [
        "Clean a link",
        "Strip common tracking parameters from a URL and copy the cleaned link. Check the domain before opening it.",
      ],
    ],
  },
  {
    id: "clipboard",
    name: "Clipboard",
    icon: ClipboardList,
    heading: "Find the thing you copied before that.",
    path: "Settings  /  Behavior  /  Local clipboard",
    items: [
      [
        "Local clipboard history",
        "Opt in to keep recent text, images and color picks on this PC. Copy an earlier item again, remove a single entry or clear the history.",
      ],
      [
        "Turn a clip into a reminder",
        "Save copied text as a context cue. Use it to bring a note back when you return to an app or folder.",
      ],
      [
        "Reuse images and colors",
        "Pin an image over your desktop or save it as a PNG to Screenshots and the Shelf. Return to a saved color swatch to copy another format.",
      ],
    ],
  },
  {
    id: "files",
    name: "File tools",
    icon: WandSparkles,
    heading: "Make the attachment fit.",
    path: "Shelf  /  Drop actions or the file menu",
    items: [
      [
        "Compress images",
        "Drop an image on Compress and check the size savings before sharing the copy. Pause keeps transparency where needed and reports when an image is already small.",
      ],
      [
        "Convert and strip metadata",
        "Convert between JPG and PNG, remove EXIF metadata or copy an image as a Base64 data URI.",
      ],
      [
        "Zip together",
        "Drop multiple items on Zip Together or bundle the files and folders in a Shelf Space. Copy the ZIP, drag it out or save it to Downloads.",
      ],
      [
        "Video to GIF",
        "With the optional FFmpeg Media Pack, turn a short video clip into a GIF from its Shelf card. Processing runs on your PC.",
      ],
    ],
  },
  {
    id: "pdf",
    name: "PDF Studio",
    icon: Files,
    heading: "One clean document, in the right order.",
    path: "Drop a PDF on the notch  /  Optional qpdf pack",
    items: [
      [
        "Merge PDFs",
        "Check first-page previews, file sizes, page counts and lock indicators. Drag to reorder or use each file’s menu. Add or remove documents without losing the output name you typed.",
      ],
      [
        "Optimize for size or web",
        "Choose Deep Lossless to recompress streams or Fast Web Linearize to prepare a document for reading online. Check the savings or see when it’s already optimized.",
      ],
      [
        "Extract or split pages",
        "Pick a preset or enter ranges such as 1–3 and 6. Export one document or split every page into a separate PDF bundled in a ZIP.",
      ],
      [
        "Rotate and unlock",
        "Rotate all or selected pages by 90° or 180°. With permission and the password when required, save an unlocked copy of a document you own.",
      ],
      [
        "Use the result",
        "Save to Downloads, copy the file, open it, reveal it in Explorer or drag it into another app. The output joins your Shelf. Edit files takes you back to your queue.",
      ],
    ],
  },
  {
    id: "audio",
    name: "Audio & meetings",
    icon: AudioLines,
    heading: "Know when your mic is live.",
    path: "Media  /  Ctrl + Alt + M",
    items: [
      [
        "Mic and camera activity",
        "See the app using your microphone or camera when Windows reports it. A waveform shows mic activity. Click the mic or use the shortcut to mute the default Windows input.",
      ],
      [
        "Scroll for volume",
        "Scroll over the resting notch or speaker icon to adjust system volume. Drag the slider, mute output, refresh devices or switch between headphones, speakers and monitor audio.",
      ],
      [
        "Meeting Mode",
        "Choose distracting windows to park in a Before Call group. Quiet screenshot and download alerts during the meeting, then return to the parked group.",
      ],
      [
        "Control playback",
        "See the current track and artist from supported Windows media sessions. Play, pause or skip tracks without bringing the player forward.",
      ],
    ],
  },
  {
    id: "focus",
    name: "Focus & cues",
    icon: Timer,
    heading: "Reminders that know where you are.",
    path: "Focus or Cues  /  Ctrl + Alt + C",
    items: [
      [
        "Focus timer",
        "Start a 5, 15, 25 or 45 minute session or enter a duration in search. Watch the countdown in the notch, pause, continue or cancel. Set a parked project to return to when time runs out.",
      ],
      [
        "Context cues",
        "Create a reminder from the active app. Match an app, part of a window title or a folder, or leave it open to any context. Add a time like “in 25m” or “tomorrow 9am”.",
      ],
      [
        "Act when ready",
        "Defer, reactivate, complete or delete a cue. Snooze a reminder or review pending notifications in the header while your current draft stays in place.",
      ],
    ],
  },
  {
    id: "commands",
    name: "Command Studio",
    icon: Calculator,
    heading: "Answers without a new tab.",
    path: "Search  /  Ctrl + Alt + K",
    items: [
      [
        "Quick jump",
        "Find an open window, resume a workspace or look up a checkpoint, Shelf item, cue or agent. Start timers and create cues from the same keyboard-driven search.",
      ],
      [
        "Calculate and convert",
        "Try “18% of 3500”, “1440px to rem” or “72 f to c”. Convert lengths, storage units, temperatures and CSS values. Press Enter to copy the answer.",
      ],
      [
        "Check world time",
        "See UTC, New York, London and Tokyo together. Look up the time in a city or convert a meeting time between time zones.",
      ],
      [
        "Pick a screen color",
        "Use the screen eyedropper’s magnified view to sample a pixel. Right-click to cycle formats, click to copy or press Escape to cancel.",
      ],
      [
        "Color Studio",
        "Enter a HEX or RGB value for a live swatch. Copy HEX, RGB or HSL and revisit recent picks in the optional clipboard history.",
      ],
    ],
  },
  {
    id: "continuity",
    name: "Checkpoints",
    icon: PanelsTopLeft,
    heading: "Leave a starting point for tomorrow.",
    path: "Folder icon  /  Checkpoints & Recent",
    items: [
      [
        "Remember locations",
        "Attach up to 12 local files, folders or web links to a project. The optional bundled VS Code extension copies a saved file’s line and column for later.",
      ],
      [
        "Review changes",
        "Check names, sizes and timestamps for changes since you attached a file or folder. Review recent returns, then choose which locations to reopen.",
      ],
      [
        "Save a checkpoint",
        "Keep a named set of resources and the next step after you close the apps. Changed items need explicit selection. Clearing recent returns leaves saved checkpoints intact.",
      ],
      [
        "Session snapshots",
        "Take a snapshot now or enable automatic snapshots. After a Windows restart, review which available apps and locations to reopen. Save edits first. A snapshot can’t restore unsaved content or a running process.",
      ],
    ],
  },
  {
    id: "developers",
    name: "Developer tools",
    icon: CodeXml,
    heading: "Know when a job needs you.",
    path: "Settings → Agents  /  Command Studio → Dev Ports",
    items: [
      [
        "Follow a running job",
        "Pick a process by name or PID while parking a project. Pause alerts you when it exits so you can check the result. An exit alone doesn’t indicate success.",
      ],
      [
        "Coding agent alerts",
        "Connect Claude Code, Codex CLI, Gemini CLI or PowerShell builds with the local hooks in Settings. Send a test alert. Check progress, approval requests, errors and completions, then jump back or dismiss.",
      ],
      [
        "Dev Ports",
        "Find local development servers by port, process or runtime. Show or hide system entries, open a local URL, copy it or stop a development server.",
      ],
    ],
  },
  {
    id: "settings",
    name: "Personalization",
    icon: SlidersHorizontal,
    heading: "Make the notch yours.",
    path: "Settings  /  Appearance, Behavior and System",
    items: [
      [
        "Notch or Island",
        "Dock to the top edge or leave a little space above the Island. Pick Small, Default or Large. Choose Frost, Black, Light, Graphite or Auto and one of six accents.",
      ],
      [
        "Movement and controls",
        "Use hover or click only. Choose Glide or reduced motion, hide Pause in fullscreen and start it with Windows. Hover or focus an icon to see its hint in the header.",
      ],
      [
        "Set your shortcuts",
        "Choose letters for Pause, Review, Parked workspaces and Bring back all. The shortcut grid checks conflicts and keeps the fixed commands available.",
      ],
      [
        "Choose what appears",
        "Switch media, context cues, mic radar, volume scrolling, screenshot and download alerts, clipboard history and session snapshots on or off. Clear local data from System.",
      ],
      [
        "Local tool packs",
        "Install the optional qpdf PDF Pack or FFmpeg Media Pack from Tools. Follow progress while using other panes. File processing happens locally.",
      ],
    ],
  },
];
