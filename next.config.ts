import type { NextConfig } from "next";
import { existsSync } from "node:fs";

const review = process.env.NEXT_PUBLIC_MIDSTEP_REVIEW === "1";
const hasDownloads = existsSync("public/review-downloads");
const isolated = !existsSync("wrangler.jsonc") && existsSync("public/review-downloads/checksums.txt");
if (review ? !isolated : hasDownloads) {
  throw new Error("Use packaging/review-site.ps1 for an isolated Midstep review.");
}

const nextConfig: NextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  images: { unoptimized: true },
  async headers() {
    return [
      {
        source: "/",
        headers: [
          { key: "Cache-Control", value: "public, max-age=0, must-revalidate" },
        ],
      },
      {
        source: "/:guide(features|whats-new)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=0, must-revalidate" },
        ],
      },
    ];
  },
};
export default nextConfig;
