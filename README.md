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

The private preview offers the browser demo and identifies the Windows build as private. Only set `NEXT_PUBLIC_DOWNLOAD_URL` to a public HTTPS URL after approving the Windows ZIP for distribution. Check the version, platform and signing information in `components/Release.tsx` before rebuilding. Never put a secret or expiring private URL into that variable.

## Product walkthrough

Scrolling unfolds a project card into a Windows desktop. A client request interrupts checkout work. Pause parks the three project windows, leaves Chat visible, suggests only the new invoice and portal on return, then restores the layout and next step. The five beats are in `components/film/frames.ts`. Reverse scrolling follows the same path. Short screens and reduced motion use a static walkthrough.

The optional browser demos cover checkout, design and research. All feature examples, answers and shortcuts are readable without interaction. The Windows app only offers windows it can identify, and the user confirms the switch.

## Manual checks

1. Scroll in both directions, stopping at each transition. Check that the final note, answers and closing action remain readable at narrow widths.
2. Pause the default three windows, review the interruption and switch. The invoice and portal should park, chat should stay open and the note should return.
3. Go back, change the window selection and review again. Only two new windows should be suggested, even after a previous custom selection.
4. Test Resume only from the review, then Previous step. It should go back to the review. Try the same from the edge preview and expect the interruption screen.
5. Try an empty selection, editing the note, Enter, keyboard navigation, Escape in the preview dialog, mobile touch and reduced motion.

This repository contains the website only. The Windows app, local workspace data and release binaries stay separate.
