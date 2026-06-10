# Personal Website v2 — Deploy Notes

## Before deploying, replace 2 placeholder assets:
1. `public/images/avatar-podium.jpg` — currently an "MB" placeholder. Copy your real photo here.
2. `public/cv.pdf` — missing. Copy your CV here.
(Both files exist in your current live deployment / old project folder.)

## Deploy
```bash
npm install
npm run build      # verify
npx vercel --prod  # deploys to the linked project
```
This folder is pre-linked to your Vercel project `personal-website`
(see .vercel/project.json), so `vercel --prod` updates murodjonberdimurodov.xyz.

## What changed (v2)
- 3D animated econometric surface in the hero (Three.js / react-three-fiber),
  indigo→cyan wireframe + data points, mouse parallax, reduced-motion safe
- Bloomberg-style stat ticker strip under the hero
- Chart-grid backdrop, terminal-style eyebrows ($ / › / //)
- Full case-study pages for all 3 projects (problem → approach → outcome)
- Experience page rebuilt as a timeline; blog "coming soon" state with CTA
- Same color system, fonts (Geist, now bundled locally), and content as v1
