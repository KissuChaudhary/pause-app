import { spawnSync } from "node:child_process";
import { cpSync, existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { CACHE_DIR } from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// The site only uses OpenNext's read-only static assets cache. Stage it just
// like OpenNext deploy does, without starting a local workerd on Windows.
const assets = ".open-next/assets";
const build = readFileSync(join(assets, "BUILD_ID"), "utf8").trim();
const cache = ".open-next/cache";
if (!build || !existsSync(join(cache, build))) {
  throw new Error("Missing prerendered routes for this Worker build.");
}
if (process.env.NEXT_PUBLIC_MIDSTEP_REVIEW || existsSync(join(assets, "review-downloads"))) {
  throw new Error("Local packages cannot be deployed.");
}
cpSync(cache, join(assets, CACHE_DIR), { recursive: true });

if (process.argv.includes("--deploy")) {
  // As in OpenNext's deploy command, tell Wrangler the bundle and cache
  // are ready so it won't invoke the OpenNext CLI a second time.
  const result = spawnSync(process.execPath, ["node_modules/wrangler/bin/wrangler.js", "deploy"], {
    stdio: "inherit",
    env: { ...process.env, OPEN_NEXT_DEPLOY: "true" },
  });
  if (result.error) throw result.error;
  process.exitCode = result.status ?? 1;
}
