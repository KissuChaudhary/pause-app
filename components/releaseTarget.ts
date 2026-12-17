// The one public Windows installer. Every download button, the size and the
// digest in the FAQ read from here. Only the isolated review build serves a
// local copy (packaging/review-site.ps1).
export const review = process.env.NEXT_PUBLIC_MIDSTEP_REVIEW === "1";
export const product = "Midstep";
export const version = "0.1.0";
export const file = `${product}-${version}-Setup.exe`;
export const size = "73 MB";
export const sha256 =
  "5815DE5D60F9202318DE5042A18B7CCC874542D14F438CF0F8BB45AA3D3F4449";

export const download = review
  ? `/review-downloads/${file}`
  : `https://github.com/KissuChaudhary/midstep-app-release/releases/download/v${version}/${file}`;
