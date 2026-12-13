import type { Metadata } from "next";
import "@fontsource-variable/dm-sans/index.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "@fontsource-variable/inter-tight/index.css";
import "./globals.css";
import "./desktop.css";
import "./studio.css";
import "./demo.css";
import "./guide.css";

const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.SITE_URL || (domain ? "https://" + domain : "http://localhost:3000"),
  ),
  title: "Pause for Windows — A back button for your work",
  description:
    "Put a group of windows aside, leave yourself a reminder, and come back after the interruption. A local desktop utility for Windows 11.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
