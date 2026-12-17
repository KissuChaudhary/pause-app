// The one public Windows installer. Every download button, the size and the
// digest in the FAQ read from here. Only the isolated review build serves a
// local copy (packaging/review-site.ps1).
export const review = process.env.NEXT_PUBLIC_MIDSTEP_REVIEW === "1";
export const product = "Midstep";
export const version = "0.1.0";
export const file = `${product}-${version}-Setup.exe`;
export const size = "73 MB";
export const sha256 =
  "072F222E435AD61F2AA3A3CE1A6285A98715B67DF3A4DF90A16195812AA58CD6";

export const download = review
  ? `/review-downloads/${file}`
  : `https://github.com/KissuChaudhary/pause-app/releases/download/v${version}/${file}`;
