# Pause for Windows

Next.js landing page for the Pause desktop utility. The browser demo uses fictional windows and temporary React state. It never reads or changes the visitor’s desktop. Refresh to clear the demo.

## Local development

Use Node.js 24.15 or newer on the 24.x LTS line and npm. Run `npm ci`, then `npm run dev`. Open [localhost](http://localhost:3000).

- `npm test` runs the component regressions with jsdom.
- `npm run lint` checks the application and components.
- `npm run check` runs strict TypeScript.
- `npm run build` and `npm start` serve the production build.

## Vercel

Import the repository root using the Next.js preset and default build settings. No secrets or environment variables are required for the private preview. The fonts and illustrations ship with this repository. Social cards use the Vercel production host automatically. For a custom domain set `SITE_URL` to the full HTTPS origin before deploying.

By default the preview buttons explain availability and link to the demo. Only set `NEXT_PUBLIC_DOWNLOAD_URL` to a public HTTPS URL after approving the Windows ZIP for distribution. Check the version, platform and signing information in `components/Release.tsx` before rebuilding. Never put a secret or expiring private URL into that variable.

## Product walkthrough

The top card starts at the end of a call. Change which windows should be put aside, return to the checkout project, then replay. Below it, Coding, Design and Research each load different demo windows and a next step. Visitors can control the four scenes or play a 16-second tour. All examples are browser illustrations. The Windows app only offers new windows it can identify, and the user confirms the switch.

## Manual checks

1. Pause the default three windows, review the interruption and switch. The invoice and portal should park, chat should stay open and the note should return.
2. Go back, change the window selection and review again. Only two new windows should be suggested, even after a previous custom selection.
3. Test Resume only from the review, then Previous step. It should go back to the review. Try the same from the edge preview and expect the interruption screen.
4. Try an empty selection, editing the note, Enter, keyboard navigation, Escape in the preview dialog, mobile touch and reduced motion.

This repository contains the website only. The Windows app, local workspace data and release binaries stay separate.
