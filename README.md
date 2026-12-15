# Midstep for Windows

Next.js landing page for the Midstep (formerly Pause) desktop utility. The browser demo uses fictional windows and temporary React state. It never reads or changes the visitor’s desktop. Refresh to clear the demo.

## Local development

Use Node.js 24.15 or newer on the 24.x LTS line and npm. Run `npm ci`, then `npm run dev`. Open [localhost](http://localhost:3000).

- `npm test` runs the component regressions with jsdom.
- `npm run lint` checks the application and components.
- `npm run check` runs strict TypeScript.
- `npm run build` and `npm start` serve the production build.

## Vercel

Import the repository root using the Next.js preset and default build settings. No secrets or environment variables are required for the public download. The fonts and illustrations ship with this repository. Social cards use the Vercel production host automatically. For a custom domain set `SITE_URL` to the full HTTPS origin before deploying.

[Download Pause 0.1 (public release before Midstep cutover) for Windows 11 x64](https://github.com/KissuChaudhary/pause-app/releases/download/v0.1/Pause-0.1-Setup.exe) for free. Run the per-user installer (no administrator prompt required), or use the [portable ZIP](https://github.com/KissuChaudhary/pause-app/releases/download/v0.1/Pause-0.1-win-x64.zip). Both builds are unsigned. [Release notes and checksums](https://github.com/KissuChaudhary/pause-app/releases/tag/v0.1).

For a new release, publish the `.exe` installer, portable ZIP and their SHA-256 files on GitHub Releases first. Verify the public downloads, then update the version and size in `components/Release.tsx` and check the download tests. The GitHub source archives contain this website only.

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
