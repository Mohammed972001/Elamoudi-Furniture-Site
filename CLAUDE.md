<!-- SPECKIT START -->
For additional context about technologies to be used, project structure,
shell commands, and other important information, read the current plan:
specs/002-seo-geo-relaunch/plan.md
<!-- SPECKIT END -->

**Kept out of search since 2027-01-02, by the user's order.** Every page and file sends `noindex` (`src/app/layout.tsx`, `next.config.ts`,
`public/_headers`), and robots.txt stays open so search engines can read it. ChatGPT's crawlers get an empty page (`worker.mjs`), and `/llms.txt` was removed. Do not remove it unless the user asks.

Older SEO notes (April 2026) live in `specs/` (SEO-SPEC-*.md, CLAUDE.md, AGENTS.md); treat them as input only.
