import Image from "next/image";

const previews: Record<string, [string, number, string]> = {
  workspaces: [
    "review",
    642,
    "The window selection and next step inside Pause",
  ],
  capture: [
    "redacted",
    483,
    "The address on a receipt blurred in the screenshot preview",
  ],
  commands: [
    "orange",
    457,
    "Command Studio displaying HEX, RGB and HSL values for a shade of orange",
  ],
  shelf: [
    "feedback",
    446,
    "A merged PDF on the Shelf with actions to open, copy or edit it",
  ],
  audio: ["outputs", 446, "The audio output menu with headphones selected"],
  focus: [
    "editor",
    362,
    "The context cue editor with an optional app, window title, folder and time",
  ],
  pdf: ["pdf", 479, "The PDF Studio merge queue and output filename"],
  settings: ["keyboard", 464, "Shortcut settings with the letter grid open"],
};

export function Preview({ section }: { section: string }) {
  const shot = previews[section];
  if (!shot) return null;
  const [file, height, alt] = shot;
  return (
    <figure className="appPreview">
      <Image
        unoptimized
        src={`/notch/${file}.png`}
        width={704}
        height={height}
        alt={alt}
      />
    </figure>
  );
}
