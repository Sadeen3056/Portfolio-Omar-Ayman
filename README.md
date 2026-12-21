# Omar Fathi — AI Portfolio (React + TypeScript + Vite)

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build
```

## Where to edit
- `src/data/siteData.ts`: all copy, links, projects (with chess `move`), journal pages, services, process.
- `public/images/omar-cutout.webp`: your photo with the background removed (hero). `omar-portrait.jpg`: regular photo.
- `src/components/sections/HeroSection.tsx` + `src/lib/pointcloudScene.ts`: ring loader, 66,000-dot assembly, photo with cursor spotlight reveal.
- `src/components/sections/CasebookSection.tsx` + `src/components/casebook/*`: the Journal (3D sketchbook, magnifier lens, page turns). Chapter text, cards, photos, pins live in `casebook` inside `src/data/siteData.ts`.
- To use your own photos in the book, set `src` on a photo in `casebook` (e.g. `/images/my-chess.jpg`).

## Notes
- Fonts (Anton + Hanken Grotesk) are bundled via @fontsource, so they work offline.
- LinkedIn uses the link you gave; your GitHub README lists a different one (`omar-ayman-2a2182390`). Check which is right.
- Projects without screenshots: add `image: { src, alt }` in `siteData.ts`.
