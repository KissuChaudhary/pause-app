import type { Metadata } from "next";
import "@fontsource-variable/manrope/index.css";
import "@fontsource-variable/newsreader/standard-italic.css";
import "./globals.css";
import "./desktop.css";
import "./features.css";
import "./demo.css";
import "./guide.css";
import "./hero.css";
import "./film.css";
import "./ending.css";
import "./projects.css";
import "./tour.css";
import "./samples.css";
import "./everyday.css";

const domain =
  process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.SITE_URL ||
      (domain ? "https://" + domain : "http://localhost:3000"),
  ),
  title: "Pause — A top drawer for Windows",
  description:
    "A single notch for Windows 11. Switch projects, redact screenshots, merge PDFs and mute your mic without losing your place. Free to use. No account required.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
