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
};
export default nextConfig;
