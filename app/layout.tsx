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
import "./pillars.css";

const domain =
  process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.SITE_URL ||
      (domain ? "https://" + domain : "https://midstep.app"),
  ),
  applicationName: "Midstep",
  title: "Midstep — The utility notch Windows 11 is missing",
  description:
    "Midstep for Windows 11. Park a workspace, catch coding agent alerts, merge PDFs and redact screenshots from one notch. Free for Windows 11, with local processing and no account.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
