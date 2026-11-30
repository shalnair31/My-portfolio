# Shalini Nair — Website Source

Includes the complete current website source, configuration, dependency lockfile, tests, source records, four photographs and seven PDF essays.

## Run locally

1. Install Node.js LTS (22.12 or newer) and Bun from https://bun.sh.
2. Open a terminal in this folder.
3. Run `bun install --frozen-lockfile`.
4. Run `bun run dev` and open the local address shown.

Tests: `bun run test`
Production build: `bun run build`
Production preview: `bun run preview`

The included Vite configuration uses `@lovable.dev/vite-tanstack-config`, with Cloudflare as its default production target. Deployment needs separate host configuration; this download does not publish the site.

## Content

- `src/lib/content.ts`: contemporary copy, figures, awards, writing and contact details.
- `src/lib/history.ts`: historical source material.
- `src/routes/`: pages.
- `src/styles.css`: styling.
- `.lovable/source/`: original source records and redesign notes.
- `src/assets/`: unchanged media pointers.
- `public/__l5e/assets-v1/`: verified local media copies matching those pointers for use outside Lovable.

Google Fonts and LinkedIn require internet access. Contact links open an email application or LinkedIn. No database or login service is connected.

Dependencies, generated build output, caches, repository metadata and secrets are excluded. Install dependencies before running. All media were checked for file type and size. A fresh installation and production build of this exported copy have not been run.
