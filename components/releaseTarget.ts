// Only the isolated review build has local copies of both verified packages.
export const review = process.env.NEXT_PUBLIC_MIDSTEP_REVIEW === "1";
export const version = "0.1.2";
export const product = "Midstep";
export const notch = "00.8.4";
export const file = `${product}-${version}-Setup.exe`;
export const portableFile = `${product}-${version}-win-x64.zip`;

const tag = "v0.1.2";
const releases = "https://github.com/KissuChaudhary/pause-app/releases";
const base = review ? "/review-downloads" : `${releases}/download/${tag}`;
export const download = `${base}/${file}`;
export const portableDownload = `${base}/${portableFile}`;
export const checksums = review
  ? `${base}/checksums.txt`
  : `${releases}/tag/${tag}`;
