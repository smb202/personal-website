# Deploying

- Pushing `main` publishes to murodjonberdimurodov.xyz (Vercel) and GitHub Pages.
- Pushing any other branch creates a Vercel preview.
- The tag `backup-restored-2026-12-29` is the dark version of the site from before the redesign.
- Deploy through Git only. `vercel --prod` from a local folder can put a different version live than the one on GitHub.

Content lives in `lib/data.ts` and `lib/projects.ts`, chart data in `lib/ecb-series.ts`.
The CV is `public/cv.pdf`, and the link preview image is `app/opengraph-image.png`.
