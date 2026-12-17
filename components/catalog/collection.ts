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
        "Focus on a parked project",
        "Choose Focus for… on a parked workspace and set a timer for your detour. When it ends, your next step appears with Resume and Switch. Nothing moves until you choose.",
      ],
      [
        "Attach straight from Shelf",
        "Open a file’s menu and choose Attach to followed by the workspace name. Save an important attachment to a permanent folder first.",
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
        "Find a new screenshot",
        "Start a snip in Midstep or use Windows Snipping Tool. When the screenshot saves, a thumbnail appears in the notch. Hover to keep it there or drag it into another app.",
      ],
      [
        "Copy text offline",
        "Extract text from an image with local OCR. Copy the words straight into a message or document without retyping them.",
      ],
      [
        "Hide more than one detail",
        "Choose Redact and draw over each area. The opaque mosaic uses a neutral pattern. Select a mask to adjust or delete it, undo the last change, or hold Original to compare.",
      ],
      [
        "Drag the edited picture",
        "Choose Done, then drag the image itself into another app. Copy, save, pin and text recognition use the masked version. The screenshot on disk stays unchanged.",
      ],
      [
        "Pin a floating reference",
        "Keep an image above other windows and drag it to move. Scroll to zoom from 40% to 200%, use − or + for a step or click the percentage to reset. Shift + scroll changes opacity. Use Drag to app to export it, then double-click or press Escape to dismiss.",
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
        "Catch files anywhere",
        "While dragging a file in Explorer, shake the pointer back and forth. Drop it into Catch beside your cursor. Add more from other folders, then drag the bundle out together as copies. The originals stay put.",
      ],
      [
        "Paste without keeping a history",
        "If an app won’t let you drag a picture, copy it first. Open Shelf or Catch and use Paste or Ctrl + V. Paste works even when clipboard history is off.",
      ],
      [
        "Find a new download",
        "Open a new download, copy it, show its folder or drag it straight into an email. Browse recent files, preview images, keep them on the Shelf or delete the download.",
      ],
      [
        "Drop files on the notch",
        "Hold a file over the notch to see actions for that file type. Keep files, folders, images, links and text together, then drag items out when you need them.",
      ],
      [
        "Select a batch",
        "Choose Select, Ctrl-click individual files or Shift-click a range. Ctrl + Space toggles the focused card. Drag files and folders together, ZIP just those items or merge selected PDFs. Unselected files stay out of the batch.",
      ],
      [
        "Create a Space and fill it",
        "Choose + Space, name it and pick several items before moving them together. Or select items first and create a Space from Move to. A parked workspace can act as a Space too. Resume it to surface its pinned items. Undo restores each item’s previous Space.",
      ],
      [
        "Drop on a Space",
        "Drag a file from Explorer or a card from Shelf onto a Space name. Drop on All to clear the assignment. Changing a Space leaves the file in its original folder.",
      ],
      [
        "Move between folders",
        "Open a file or folder, copy a folder path or open a terminal at that location. Save generated files to Downloads or find them again at the front of the Shelf.",
      ],
      [
        "Clean a link",
        "Strip common tracking parameters from a URL and copy the cleaned link. Check the domain before opening it.",
      ],
      [
        "Remove or recycle",
        "Remove from Shelf takes the item off the list and offers Undo. Deleting a download sends the actual file to the Windows Recycle Bin. Save a separate copy of pasted images you need to keep.",
      ],
    ],
  },
  {
    id: "clipboard",
    name: "Clipboard",
    icon: ClipboardList,
    heading: "Find the thing you copied before that.",
    path: "Settings  /  Behavior  /  Clipboard history",
    items: [
      [
        "One timeline",
        "Opt in to keep recent text, images and color swatches on this PC in one list. Click to copy again, pin a reference image or keep a clip on Shelf. Remove a single entry or clear the history. Turning history off clears the list.",
      ],
      [
        "Move through your clips",
        "Use ↑ and ↓ to move between clips and Delete to remove one. Copying an older item brings it to the front.",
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
        "Pack matching filenames",
        "ZIP two files called notes.txt from different folders. Midstep gives each entry a distinct name in the archive and leaves the source files alone.",
      ],
      [
        "Video to GIF",
        "With the optional FFmpeg Media Pack, turn a short video clip into a GIF from its Shelf card. Processing runs on your PC.",
      ],
      [
        "Save once, find it again",
        "When a generated GIF has been saved, Show takes you to the saved copy. If recompressing a picture won’t help, Midstep keeps the original.",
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
        "Reorder without guessing",
        "When filenames match, check the parent folders. Drag a document to the insertion marker or use Alt + an arrow key. Undo the last removal or reorder without rebuilding your queue.",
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
        "Check the mic before speaking",
        "If Windows can’t confirm the microphone’s mute state, Midstep shows Mic Unknown. Check your call app before relying on mute.",
      ],
      [
        "Scroll for volume",
        "Scroll over the resting notch or speaker icon to adjust system volume. Use the larger slider, the wheel or arrow keys, mute output, refresh devices or switch between headphones, speakers and monitor audio.",
      ],
      [
        "Meeting Mode",
        "Choose distracting windows to park in a Before Call group. Recognized meeting apps start unchecked, so your call stays in view. Check the selection before you start. Screenshot and download alerts stay quiet during the meeting, then return to the parked group.",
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
        "Name your timer",
        "Start from the clock in Workspaces or open Focus. Pick 5, 15, 25 or 45 minutes or enter your own length, and give the session a label. Watch the countdown in the notch, then pause, continue or cancel.",
      ],
      [
        "Need five more minutes?",
        "Pause, resume or extend a session. Undo an accidental stop. If you miss the finish alert, reopen Focus to return to your project or add five minutes.",
      ],
      [
        "Reminder or countdown?",
        "Use a workspace reminder for a specific time. Use Focus for a countdown you can pause. Either one can lead back to a parked project, and Midstep never switches windows on its own.",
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
        "Relevant now",
        "Open Command Studio with an empty search to see what needs attention, such as an agent question or a workspace to resume. Use ↑ and ↓ to choose, then Enter to act.",
      ],
      [
        "Quick jump",
        "Find an open window, resume a workspace or look up a saved project, Shelf item, cue or agent. Start timers and create cues from the same keyboard-driven search.",
      ],
      [
        "Calculate and convert",
        "Try “18% of 3500”, “1440px to rem” or “72 f to c”. Convert lengths, storage units, temperatures and CSS values. Press Enter to copy the answer.",
      ],
      [
        "Find a server from search",
        "Type ports, localhost or a port number like 3000. Enter opens Dev, even if its tab is hidden. Back returns to your search. Type 3000 + 500 instead and you’ll get 3,500.",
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
        "Run Copy working position in the optional VS Code extension. Look under Midstep. Paste the path, line and column into Attach and press Enter. Click the filename on the workspace to jump back.",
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
        "Save a reference, keep the file",
        "Saved items and sessions remember file locations. Save important images and generated files to a permanent folder before attaching them. If you move a file, use Locate to reconnect it.",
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
    path: "Settings → Agents  /  Dev, optional  /  Command Studio",
    items: [
      [
        "One Dev view",
        "See agent activity, builds and local servers grouped by project. Needs you brings waiting requests to the top. Turn on Dev tab in notch in Settings → Behavior, then press 6 with the notch open.",
      ],
      [
        "Connect your coding tools",
        "In Settings → Agents, choose Connect beside Antigravity App, Claude Code (local sessions), Codex or Gemini CLI, then Allow alerts. There are no config files to edit. Codex may ask you to approve the hooks inside Codex, and a new session may be needed before the first alert.",
      ],
      [
        "Know when to come back",
        "Questions and permission requests get your attention when the tool reports them. Finished appears for the main task, so each subagent doesn’t interrupt you. Antigravity also posts a separate notice when a plan is ready for review. Midstep listens for local activity events, not your conversation.",
      ],
      [
        "Return to the app",
        "Midstep never answers for you. Follow the project name in the notch or in Dev, and Return brings the matching app window forward so you can see what you’re approving. If several windows match, choose one, then pick the chat inside the app.",
      ],
      [
        "Connected, detected or off",
        "Detection alone doesn’t turn on alerts. Connected appears once Midstep receives an event. Disconnect removes only what Midstep added and leaves your own edits alone. Build scripts and connection details live under Advanced.",
      ],
      [
        "Follow a running job",
        "Pick a process by name or PID while parking a project. Midstep alerts you when it exits so you can check the result. An exit alone doesn’t indicate success.",
      ],
      [
        "Know what’s on a port",
        "Find local development servers by port, process or runtime. Check the process before opening a local site and see when one process owns several ports. System entries stay tucked away until you ask for them.",
      ],
      [
        "Stop the right process",
        "Review the process and its other ports before confirming Stop. Midstep checks the process again before acting. Stopping a process can close more than one server.",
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
        "With the panel open, press 1–5 for the five everyday sections, or 6 for Dev when it’s on. Ctrl + Tab cycles forward and Ctrl + Shift + Tab goes back. Press / to search. These shortcuts pause while you type in a field. In menus, use arrows, Enter and Esc.",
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
        "Choose your notch sections",
        "Enable the optional sixth Dev destination, or keep the five everyday tools. Switch off Shake while dragging to open Catch in Settings → Behavior if you prefer dropping at the top.",
      ],
      [
        "Undo a new look",
        "Try another theme, accent or notch size. Use Undo to go back to the previous appearance.",
      ],
      [
        "Customize global shortcuts",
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
      [
        "Repair startup and check for updates",
        "If Windows points to a missing or different build, review the startup entry in Behavior. Repair it or remove it. In System, copy the build details or check for updates.",
      ],
    ],
  },
];
