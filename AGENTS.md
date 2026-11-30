# Repository Guidelines

## Project Structure & Module Organization
- `src/pages/` holds Astro routes (e.g., `src/pages/index.astro`, `src/pages/lessons/`).
- `src/components/` contains reusable UI components in `PascalCase.astro` (e.g., `src/components/Hero.astro`).
- `src/layouts/` defines shared page layouts.
- `src/styles/` stores global styles and design tokens.
- `src/content/` and `src/content.config.ts` define content collections and schemas.
- `public/` is for static assets served as-is (images, icons, downloads).
- `docs/solutions/` documents past problems (bugs, best practices, workflow patterns), organized by category with YAML frontmatter (`module`, `tags`, `problem_type`). Relevant when implementing or debugging in documented areas.

## Build, Test, and Development Commands
- `npm install` installs dependencies.
- `npm run dev` starts the Astro dev server with hot reload.
- `npm run build` builds the production site to `dist/`.
- `npm run preview` serves the production build locally for final checks.

## Coding Style & Naming Conventions
- Use the existing Astro component structure and keep components in `PascalCase.astro`.
- Match the local formatting in each file; no formatter or linter is enforced in this repo.
- Prefer concise, semantic class names and keep styles in `src/styles/` when they are shared.

## Testing Guidelines
- There is no automated test suite configured.
- Validate changes by running `npm run build` and checking pages in `npm run preview`.
- For UI changes, verify key routes like `/`, `/modules/`, and `/lessons/` in a browser.

## Commit & Pull Request Guidelines
- Follow the existing conventional commit style seen in history: `feat: ...`, `fix: ...`, `chore: ...`.
- Keep commit messages short and descriptive.
- PRs should include a summary of changes, linked issues if applicable, and screenshots or short clips for UI changes.

## Deployment Notes
- Deployments run via GitHub Actions to GitHub Pages on pushes to `main`.
- Avoid breaking changes in `src/pages/` without coordinating routing impacts.

## Changelog (every change, no prompt needed)
- Any change a visitor or student can notice (new or edited lesson, blog post, library entry, feature, UI fix, copy or pricing change) adds a bullet under `## [Unreleased]` in `CHANGELOG.md` in the same commit, without waiting to be asked (Added, Changed, Deprecated, Removed, Fixed, Security order). Small edits fold into an existing bullet. Pure refactors and `chore:` commits stay out.
- The live /changelog reads the changelog API, one entry per version. It is fed by `changelog/next.json`: the weekly `changelog-draft.yml` opens a PR with it, and merging to main runs `changelog-publish.yml` (POST, tag `changelog/vX.Y.Z`). `changelog-worker/data/entries.json` is legacy, do not edit it.
- Cutting a release by hand: move Unreleased into `## [X.Y.Z] - date`, bump `package.json` and `package-lock.json`, write `changelog/next.json` with `applyCopy` from `scripts/lib/changelog-entry.mjs` (it rejects dashes and hype words), and set `range.head` to the last commit the release covers. `npm run dev` shows the draft at the top of /changelog.
- New lessons get `publishedAt: "YYYY-MM-DD"` (release day) so the NEW badge shows for 30 days. Keep lesson counts in sync (FAQ, homepage, intro lesson, OG image, README, llms files).
- Merging to main and pushing tags publish live: ask first.
