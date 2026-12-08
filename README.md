# Feranoz / Atelier Edition — an Avenor Studio concept

A **redesigned, independent and unofficial** creative portfolio concept for Feranoz Patisserie & Café, built in React and Vite. This is **not** the cafe's official website, a paid client project or an endorsed collaboration.

## Signature cinematic opening (new)

- An atmospheric Feranoz title sequence with motion-blurred wordmark, rose-gold ornament and animated loading line
- Two burgundy curtain panels open to reveal the homepage automatically after roughly 2.7 seconds
- Staggered headline typography, photo wipe and delayed hero details
- Interactive subtle image parallax for fine-pointer devices; lightweight menu hover shines and image reveals farther down the page
- A **Skip Intro** button and Escape key support; `prefers-reduced-motion` skips the intro entirely
- CSS animations and React hooks only; no video, third-party animation packages or added network requests

## Highlights

- A full editorial redesign in burgundy, rose and old-gold with a dramatic photo-led hero
- Layered architecture storytelling and custom local illustrated photo fallbacks
- Interactive menu categories and illustrative treat detail dialogs
- Keyboard-enabled gallery navigation, thumbnail selection and fullscreen photos
- Responsive navigation, subtle scroll effects and a scroll progress indicator
- Reduced-motion preferences and visible keyboard focus styles
- Real `tel:` / Google Maps directions, with a warning to verify current details
- No third-party animation library required

## Quality assurance

The React/JSX source and CSS syntax were checked. An in-browser smoke test with React 19 verified the opening sequence, automatic dismissal, desktop and mobile layouts at 1440px and 390px, menu category filtering, mobile navigation and reduced-motion behaviour. The in-browser test used local fallback artwork because remote photography was not accessible. Run `npm run build` locally before deployment; the offline test environment could not run Vite's native Linux build binary.

## Run

```bash
npm install
npm run dev
```

## Build for Render

```bash
npm run build
```

Build command on Render: `npm ci && npm run build`; publish directory: `dist` (assuming package.json is repository root).

**Back up or clone the existing repository before replacing your existing live concept.** Nothing in this ZIP deploys automatically.

## Images, credits and content accuracy

The existing project included photographs hotlinked from Volzero's published architectural coverage of Feranoz. This redesign continues using external image URLs rather than bundling or redistributing those images. Source: Volzero, Ulysses Design Studio; photographer Prachi Khasgiwala. The architectural coverage primarily documents Feranoz's Film Nagar design, which should not be presented as guaranteed photos of the Banjara Hills location; image descriptions in the concept remain generic architectural references. Photo usage/rights are the responsibility of the site publisher; secure permission before commercial reuse.

Sample food illustrations fallback to local SVG artwork when linked Unsplash photos do not load. Menu names and descriptions are illustrative, not a verified live menu. Publicly listed phone/address can change; verify before production use.
