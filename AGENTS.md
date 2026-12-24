<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## About this project

Personal website of Marcel van Leeuwen, https://thehomelabber.io: homelab, blog, and knowledge base. Based on Dillion Verma's portfolio template. See `README.md` for setup and where to edit content.

### Content

- Blog posts: `content/blog/*.mdx`. Guides: `content/knowledge/*.mdx`. Schemas: `content-collections.ts`.
- Blog frontmatter: `title`, `publishedAt`, `summary` (required); `updatedAt`, `author` ("MvL"), `category`, `image` (optional).
- Knowledge frontmatter: `title`, `summary`, `category`, `updatedAt` (all required, date as YYYY-MM-DD).
- The filename is the URL slug. Do not rename published files without asking.
- Reuse an existing category where one fits.
- Standalone pages: `content/pages/*.md`. Blog images: `public/images/blog/`.
- Site content is in English: first person, plain words, short sentences. Keep Marcel's own voice and opinions, and do not invent experiences or facts.

### Code

- `src/data/resume.tsx` holds site details, navigation, and social links. Its `work`, `education`, `projects`, and `hackathons` lists are intentionally empty, ready for Marcel's own details. Their homepage sections are commented out in `src/app/page.tsx`; keep the components, and do not fill the lists or enable the sections without asking.
- Christmas and New Year decorations are switched in `src/config/seasonal.ts`. New Year wins if both are on.
- Dark mode is the default. Check visual changes in both themes and at phone width.
- The Content-Security-Policy in `next.config.mjs` is enforced and allows only same-origin resources. Host images and fonts locally, and test in a browser after changing it.

### Workflow

- Use pnpm. Check changes with `pnpm lint` and `pnpm build`. There is no test suite.
- Commit messages use a prefix: `blog:`, `docs:`, `style:`, `feat:`, `fix:`, `build:`, `chore:`, `assets:`.
- FluxCloud (Orbit) checks the GitHub repository every six hours and deploys new commits, so a push to the deployed branch goes live. Commit or push only when asked.
