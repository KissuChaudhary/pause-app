import Image from "next/image";

type Shot = [file: string, height: number, description: string];
const previews: Record<string, Shot[]> = {
  workspaces: [
    [
      "workspace-home",
      447,
      "A parked workspace with Resume, Switch and Keep for later",
    ],
  ],
  switch: [
    [
      "workspace-switch",
      607,
      "Switching to Storefront with three of seven windows selected to pause",
    ],
  ],
  capture: [
    [
      "redacted",
      483,
      "The address on a receipt covered by a solid mosaic in the screenshot preview",
    ],
  ],
  commands: [
    [
      "orange",
      457,
      "Command Studio with HEX, RGB and HSL values for a shade of orange",
    ],
  ],
  shelf: [
    [
      "shelfimages",
      447,
      "Two image previews on the Shelf with Copy Text, Compress and Zip actions",
    ],
  ],
  clipboard: [
    [
      "clipboard",
      447,
      "A saved color swatch and recent text from Calendar and Notes",
    ],
  ],
  files: [
    [
      "fileactions",
      447,
      "Image actions including conversion to JPG and EXIF removal",
    ],
  ],
  continuity: [
    [
      "saved-work",
      513,
      "History with a recent return, saved work and a previous session",
    ],
  ],
  recovery: [
    [
      "previous-session",
      513,
      "Three ready files selected and a changed editor position left unchecked",
    ],
  ],
  developers: [
    [
      "agents-waiting",
      447,
      "Dev with an Antigravity question waiting in one project and a Vite server in another",
    ],
    [
      "dev-stop",
      447,
      "Dev asks before stopping a Node.js process that owns two ports",
    ],
  ],
  audio: [["outputs", 447, "The audio output menu with headphones selected"]],
  focus: [
    [
      "editor",
      241,
      "Midstep New cue composer targeting Estimate.xlsx in Excel when you return, with time chip and Edit rule",
    ],
  ],
  pdf: [["pdf", 479, "The PDF Studio merge queue and output filename"]],
  settings: [["keyboard", 465, "Shortcut settings with the letter grid open"]],
};

export function Preview({ section }: { section: string }) {
  const images = previews[section];
  return images?.map(([file, height, alt]) => (
    <figure key={file} className="appPreview">
      <Image
        unoptimized
        src={`/notch/${file}.png`}
        width={704}
        height={height}
        alt={alt}
      />
    </figure>
  ));
}
