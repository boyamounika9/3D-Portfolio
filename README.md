# Boya Mounika — 3D Developer Portfolio

A premium, single-page developer portfolio built with React, Vite, Tailwind CSS,
Framer Motion, GSAP/ScrollTrigger, Lenis, and React Three Fiber. A fixed 3D scene
sits behind the page and reacts to scroll position, mouse movement, and section
context as you move through Hero → About → Skills → Projects → Experience →
Education → Contact.

## Running it locally

```bash
npm install
npm run dev      # http://localhost:5173
```

Production build:

```bash
npm run build    # outputs to dist/
npm run preview  # serve the build locally
```

Requires Node.js 18+.

## A note on the reference site

You asked for this to match `red1-for-hek.vercel.app` as closely as possible.
That site is a client-rendered React app, and the tools available in this
environment can only fetch raw HTML — there's no headless browser to execute
its JavaScript or take a screenshot, and the `vercel.app` domain isn't
reachable from the sandboxed network either. So I couldn't pixel-clone it
directly. Instead, I rebuilt it from the full behavioral spec you described:
fixed global 3D scene, scroll-linked camera and character movement, mouse
parallax, content-left/character-right composition, floating idle animation,
and smooth-scroll transitions — implemented fresh with your content, your
colors, and an original character.

## What's inside

- **`src/three/`** — the 3D scene. `Experience.jsx` sets up the canvas and
  lighting; `Avatar.jsx` is a procedurally-built stylized bust (no external
  3D model was available, so it's constructed from primitives — sphere head,
  capsule torso, animated eyes/blink, ponytail sway, head-tracks-cursor, and
  a wave gesture that triggers near the Contact section); `CameraRig.jsx`
  drives camera position/FOV/look-at; `waypoints.js` defines one camera +
  avatar pose per section, and the two leads damp-interpolate between them
  as you scroll.
- **`src/lib/scrollStore.js` + `useSectionStage.js`** — a plain mutable
  object updated by GSAP ScrollTrigger and read every animation frame, so
  the 3D scene stays in sync with scroll without triggering React re-renders.
- **`src/lib/useLenis.js`** — native browser scroll tracking (the file name
  is a holdover from an earlier iteration that used the Lenis smooth-scroll
  library; it was removed because its added momentum made scrolling feel
  laggy/uncontrolled — this file now just wires native scroll position into
  `scrollState` and exposes `scrollToTarget()` for nav-link jumps).
- **`src/data/portfolio.js`** — all of your content lives here, including a
  `track` field on every project (`fullstack` / `frontend` / `uiux`) that
  drives which horizontal row it appears in.
- **`src/components/ScrollRow.jsx`** — the horizontal project carousel:
  click-and-drag, native trackpad/touch swipe, or the arrow buttons all
  work; edge gradients hint when there's more to scroll.
- **`src/components/TiltCard.jsx`** — the spotlight + 3D-tilt card used in
  the Skills section (and easy to reuse elsewhere if you want that effect
  on more cards later).
- **`src/sections/`** — one file per page section.

## Projects section — three horizontal rows

Projects are now grouped by depth instead of one long grid:

- **Full-Stack** — the 6 builds with a real backend.
- **Frontend Only** — JS/HTML/CSS/React Native builds with no backend,
  including the two screenshots and the UPSC app screen recording you sent.
- **UI / UX Design** — your 4 Figma pieces (mood board, icon set, color
  palette, landing concept), now shown with real preview images instead of
  just Drive links.

Each row scrolls horizontally — drag with the mouse, swipe on trackpad/touch,
or use the arrow buttons under each row.

## Skills section

Redesigned as four interactive cards (Frontend / Backend / Database /
Tooling), each with a cursor-tracked 3D tilt and a soft color-matched glow
that follows your pointer. Tilt is automatically disabled on touch devices.

## A note on the upsc-app video

`upsc_app__1_.mp4` is included as-is (re-muxed with `faststart` so it
streams instead of fully downloading first) at **public/projects/upsc-app.mp4**
— about 5.6MB. That's the only meaningfully large asset in the project; if
you ever want to trim the overall download size, that file and/or its poster
(`upsc-app-poster.jpg`) are the place to start.

## Content corrections

In your `projects_data.txt`, the GitHub and LinkedIn links were swapped
(the line labelled "GitHub" pointed to your LinkedIn profile and vice
versa). I corrected this throughout the site:

- GitHub: `https://github.com/boyamounika9`
- LinkedIn: `https://www.linkedin.com/in/boya-mounika-21964b26a/`

## Design system

Dark theme matching the navy/violet palette already present in your own
project screenshots — `ink` (background surfaces), `mist` (text), `violet`
+ `cyan` + `magenta` (accents). Display type is Space Grotesk, body text is
Plus Jakarta Sans, and labels/nav/UI chrome use JetBrains Mono for a
developer-tool feel.

## Known limitation

There's no way to render a live preview or screenshot from this environment
(no browser tool), so the build was verified with `npm run build` (compiles
clean) rather than a visual check. Worth a quick look at responsive
breakpoints (especially `lg:` where the avatar column appears) once you run
it locally — that's the one thing I couldn't verify firsthand.
