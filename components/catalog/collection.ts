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
  items: [title: string, description: string, preview?: string][];
};

export const collection: Group[] = [
  {
    id: "workspaces",
    name: "Workspaces",
    icon: LayoutGrid,
    heading: "Pause a project. Keep the call open.",
    path: "Work  /  Ctrl + Alt + D",
    items: [
      [
        "Quick pause",
        "One click puts the eligible windows on this desktop aside. They stay open on the taskbar. Use Pause windows (Ctrl + Alt + P) to choose them yourself.",
      ],
      [
        "Choose windows",
        "Pick windows on a miniature desktop, including ones hidden behind others. Larger sets switch to tiles, then a searchable list above 16 windows. Double-click to select just one, drag across tiles, or select by app or display.",
      ],
      [
        "Keep an app open",
        "Right-click a window to leave it out this time, until it closes, or every time you pause that app. You can still select it manually. Remove saved rules in Settings → Behavior.",
      ],
      [
        "Leave a next step",
        "Type a note and press Enter to pause. Drop in files, folders or a link, or set a reminder. Press F2 on a parked workspace to edit its name, note or reminder in place.",
      ],
      [
        "Keep for later",
        "Click an attached filename on the workspace to open it. Choose Keep for later to keep the next step and attachments after Resume. Open Saved on the card or find the copy under Saved for later in Workspaces.",
      ],
      [
        "Resume alongside your work",
        "Resume brings back a project in its previous layout and leaves your current windows alone. Click a smaller project’s name to resume it, or drag from Resume to another row and release there.",
      ],
      [
        "Switch back",
        "Ctrl + Alt + R suggests windows that appeared since you paused. Check the selection and press Enter to park those windows and return. Repeat to unwind interruptions in reverse order. After a restart, pick windows manually.",
        "switch",
      ],
      [
        "Return one window",
        "Click a workspace thumbnail and pick a single window. The rest stay parked. Opening a window from the taskbar also releases it from the group.",
      ],
      [
        "Add or move windows",
        "Forgot a window? Open the thumbnail and choose Add windows. Use the menu beside a parked window to move it into another workspace, leaving at least one behind.",
      ],
      [
        "Switch from the keyboard",
        "Press Ctrl + Alt + D and use ↑ or ↓ to pick a project. Enter resumes it. Shift + Enter reviews a switch. For a quicker return, hold D while choosing and release it to resume. Esc cancels.",
      ],
      [
        "Undo or bring back all",
        "Ungroup leaves the windows minimized. In Workspaces, Ctrl + Z undoes the last supported change while the windows are available. Undo also lives in the tray. Ctrl + Alt + Shift + R restores all available groups.",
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
        "Start a snip in Midstep or use Windows Snipping Tool. When the screenshot saves, a thumbnail appears in the notch. Hover to keep it there or drag it into another app.",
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
        "Drop an image on Compress and check the size savings before sharing the copy. Midstep keeps transparency where needed and reports when an image is already small.",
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
        "Press Ctrl + Alt + C in a document or folder. Write your note, check the target and press Enter. Add “in 25m” to wait for both the time and the matching document.",
      ],
      [
        "Act when ready",
        "Snooze a cue or mark it done. Click a verified folder to open it, undo a completion or restore a note from Completed for up to 14 days (50 notes).",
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
        "Find an open window, resume a workspace or look up a saved project, Shelf item, cue or agent. Start timers and create cues from the same keyboard-driven search.",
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
    name: "Saved work",
    icon: PanelsTopLeft,
    heading: "Pick up where you left off.",
    path: "Workspaces → Saved for later  /  View history",
    items: [
      [
        "Save a next step",
        "Choose Keep for later on a workspace, or open History → New saved item to start with just a note. These saved copies are your checkpoints. Recent returns last until you quit.",
      ],
      [
        "Attach files and folders",
        "Drop files, folders or a web link onto a workspace or into the pause review. Attach accepts up to 12 locations. If one can’t be added, the others stay. Undo removes the batch.",
      ],
      [
        "Return to a line in VS Code",
        "Run Copy working position in the optional VS Code extension. Look under Midstep or, in earlier versions, Pause. Paste the path, line and column into Attach and press Enter. Click the filename on the workspace to jump back.",
      ],
      [
        "Find and edit saved work",
        "Workspaces shows up to three recent saved copies after you resume. Search by name, note or filename in History or with Ctrl + Alt + K. Press F2 to edit a saved copy. Undo a deletion within eight seconds.",
      ],
      [
        "Review changes",
        "Midstep checks names, sizes and modification times when you revisit saved work. Changed files start unchecked. Choose Open saved position to revisit a line that may have moved, Update baseline to compare future changes from now, or Locate to replace a missing path.",
      ],
      [
        "Review a previous session",
        "After a restart, open History and choose a session. Only unchanged, verified local attachments start selected. Apps, links and loose Shelf items wait for your choice. Retry failed skips successful requests. Save your edits before restarting.",
        "recovery",
      ],
      [
        "Control session snapshots",
        "Save snapshot captures app names and paths, parked projects, notes and saved locations on this PC. Midstep keeps up to five snapshots and omits window titles. In Settings → Behavior, switch off automatic snapshots or choose whether to include Shelf locations. Shelf starts off for new users.",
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
        "Pick a process by name or PID while parking a project. Midstep alerts you when it exits so you can check the result. An exit alone doesn’t indicate success.",
      ],
      [
        "Coding agent alerts",
        "Connect Antigravity App in one click with an isolated read-only local plugin (prompts and replies are never read or stored), or wire Claude Code, Codex CLI, Gemini CLI or PowerShell builds in Settings. Catch waiting questions, posted plans and brief completion alerts while subagents stay silent, test local pipe transport, and return to the verified window or pick when multiple windows are open.",
      ],
      [
        "Dev Ports",
        "Find local development servers by port, process or runtime. Show or hide system entries, open a local URL, copy it or stop a development server.",
      ],
    ],
  },
  {
    id: "settings",
    name: "Notch & settings",
    icon: SlidersHorizontal,
    heading: "Make the notch yours.",
    path: "Top of your screen  /  Settings",
    items: [
      [
        "Peek without leaving your app",
        "Hover or press and hold to see the current activity. Use the round button to pause a timer, resume a project or control playback. Move away to dismiss the peek, or click the resting notch to keep the panel open.",
      ],
      [
        "Pull down to jump",
        "Drag down from the notch and release over Work, Focus, Media, Cues or Shelf. For example, pull to Shelf to find a download in one gesture.",
      ],
      [
        "Navigate by keyboard",
        "With the panel open, press 1–5 for those five sections, Ctrl + Tab to cycle forward or Ctrl + Shift + Tab to go back. Press / to search. These shortcuts pause while you type in a field. In menus, use arrows, Enter and Esc.",
      ],
      [
        "Notch or Island",
        "Dock to the top edge or leave a little space above the Island. Pick Small, Default or Large. Choose Frost, Black, Light, Graphite or Auto and one of six accents.",
      ],
      [
        "Movement and controls",
        "Choose hover or click only. Choose Glide or reduced motion, hide Midstep in fullscreen and start it with Windows. Hover or focus an icon to see its hint in the header.",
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
