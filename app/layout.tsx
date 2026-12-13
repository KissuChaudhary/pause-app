import type { Metadata } from "next";
import "@fontsource-variable/manrope/index.css";
import "@fontsource-variable/newsreader/standard-italic.css";
import "./globals.css";
import "./desktop.css";
import "./studio.css";
import "./demo.css";
import "./guide.css";
import "./hero.css";
import "./return.css";
import "./walkthrough.css";
import "./projects.css";

const domain =
  process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.SITE_URL ||
      (domain ? "https://" + domain : "http://localhost:3000"),
  ),
  title: "Pause for Windows — A back button for your work",
  description:
    "Pause a project on Windows 11. Review what opened during an interruption, put it aside and get your windows and next step back. Try three interactive examples.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
