# Midstep for Windows

Next.js landing page for the Midstep (formerly Pause) desktop utility. The browser demo uses fictional windows and temporary React state. It never reads or changes the visitor’s desktop. Refresh to clear the demo.

## Local development

Use Node.js 24.15 or newer on the 24.x LTS line and npm. Run `npm ci`, then `npm run dev`. Open [localhost](http://localhost:3000).

- `npm test` runs the component regressions with jsdom.
- `npm run lint` checks the application and components.
- `npm run check` runs strict TypeScript.
- `npm run build` and `npm start` serve the production build.

## Local Windows release review

With the native project in the adjacent Pause folder, run `../Pause/packaging/review-site.ps1` in PowerShell. It builds a fresh local copy with the Midstep packages, checks their SHA-256 files and serves it on loopback. Use `-Port` to change the port. Stop the printed server PID when finished. The public build links to the published GitHub assets. Keep `NEXT_PUBLIC_MIDSTEP_REVIEW` unset in shared environments.

## Cloudflare Workers

One Next.js application serves the homepage and feature directory through OpenNext. The production Worker is [midstep](https://midstep.sangukissu.workers.dev). The previous Pages deployment remains available for rollback. Deploy directly from this directory. Keep the old Git integration disconnected from the release process.

- Install with `npm ci`. Run `npm test`, `npm run check` and `npm run lint` before publishing.
- `npm run build:cf` builds the Worker with OpenNext. For a local preview use `npm run preview` on a supported Linux or WSL setup. On Windows the local workerd emulator can crash. Use `npm run build` and `npm start` for local Next.js checks and verify the actual Worker after deploying.
- `npm run deploy` builds, stages the read-only prerendered cache and runs Wrangler. This avoids the Windows emulator during upload. The cache is for public prerendered content only. If moving to ISR or external cache bindings, revisit `scripts/prepare-worker.mjs` before deploying.
- Confirm both routes, in-app navigation, the six demos, social card and GitHub downloads on the deployed Worker. Keep `NEXT_PUBLIC_MIDSTEP_REVIEW` unset.
- After attaching `midstep.app` to the Worker, build with `SITE_URL=https://midstep.app` and update the default origin in `app/layout.tsx` and the link in the GitHub release notes. The domain is managed separately in Cloudflare.

[Midstep 0.1 downloads and checksums](https://github.com/KissuChaudhary/pause-app/releases/tag/v0.1.0) live on GitHub. Preserve previous release links. For future releases verify the installer and portable ZIP against their SHA-256 files, then update `components/releaseTarget.ts`, the displayed package size, installation FAQ and tests.

## Product walkthrough

The stacked dock jumps to feature demonstrations. The six comparisons under the hero lead to three sections for returning to work, handling files and controlling Windows. Native screen pairs in `components/film/frames.ts` play as each card scrolls into view and reverse on the way back. Reduced motion and disabled scripting show the result directly. The category index uses the same three sections from `components/catalog/pillars.ts`.

The hands-on samples cover screenshot redaction, PDF order, mic and volume controls, agent alerts, color formats and workspace parking. The workspace examples cover checkout, design and research. The /features directory shows all entries before filtering. Edit components/catalog/collection.ts to update the guide. The screenshots in public/notch come from native test fixtures. The Windows app only offers windows it can identify, and the user confirms the switch.

## After each feature update

1. Compare the tested Windows build with the homepage, interactive examples, shortcut list, FAQ and searchable feature guide. Show the most useful new action on the homepage and keep the exact controls and exceptions in the guide.
2. Refresh affected screenshots with native fixtures using sample data. Preserve the top edge and remove only transparent canvas padding. Check the scroll sequence in both directions, reduced motion, and desktop and mobile layouts.
3. Check the linked release before promising availability. When publishing downloads, verify both public binaries against the tested build and update the release notes, installer size, version check and SHA-256 files together.
4. Run the tests, type check, lint and production build. Verify the deployed homepage, guide search, affected interactive example and download links.

## Manual checks

1. Scroll in both directions, stopping at each transition. Check that each dock link lands on the correct tool, the action reverses and captions fit on narrow screens.
2. Pause the default three windows, review the interruption and switch. The invoice and portal should park, chat should stay open and the note should return.
3. Go back, change the window selection and review again. Only two new windows should be suggested, even after a previous custom selection.
4. Test Resume only from the review, then Previous step. It should go back to the review. Try the same from the notch preview and expect the interruption screen.
5. Try an empty selection, editing the note, Enter, keyboard navigation, Escape in the demo dialog, mobile touch and reduced motion.

This repository contains the website only. The Windows app, local workspace data and release binaries stay separate.
