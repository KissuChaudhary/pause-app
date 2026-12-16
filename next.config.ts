import type { NextConfig } from "next";
import { existsSync } from "node:fs";

if (process.env.NEXT_PUBLIC_MIDSTEP_REVIEW === "1" &&
    (process.env.CF_PAGES || !existsSync("public/review-downloads/checksums.txt"))) {
  throw new Error("Use packaging/review-site.ps1 for an isolated Midstep review.");
}

const nextConfig: NextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  // Only local binary reviews use the Next.js server.
  output: process.env.NEXT_PUBLIC_MIDSTEP_REVIEW === "1" ? undefined : "export",
  images: { unoptimized: true },
};
export default nextConfig;
