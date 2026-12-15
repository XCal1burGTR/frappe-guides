# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Docusaurus site (React, docs-only mode) that publishes the Frappe / ERPNext guides on GitHub Pages. All guides now live on **one branch** as Markdown under `docs/`; the site is built from them.

| Path | Content |
|---|---|
| `docs/index.md` | Home page / guide index |
| `docs/install/` | Frappe 14 (Ubuntu 22.04) and Frappe 15 (Ubuntu 24.04) install guides |
| `docs/post-install/` | Post-installation configuration (developer mode, production, multitenancy, SSL) |
| `docusaurus.config.js` | Site config. `baseUrl` is `/frappe-guides/`, `routeBasePath` is `/`, blog disabled |

- Commands: `npm install`, `npm start` (dev server), `npm run build` (must pass before pushing: broken links fail the build).
- Work on `dev`. Pushing `main` runs `.github/workflows/deploy.yml` and publishes to https://xcal1burgtr.github.io/frappe-guides/. Do not push `main` unless asked.
- Sidebar order comes from `sidebar_position` front matter and `_category_.json` files. Add a guide by dropping a `.md` file in a `docs/` subfolder, and add a row to the table in `docs/index.md` and `README.md`.
- MDX gotcha: in prose, bare `{`, `}` and `<tag>` break the build. Put commands and placeholders like `<server-ip>` inside code fences or backticks.
- Each guide ends with a "Still to verify" list. The commands were reviewed against the Frappe docs on 2026-12-15 but **not** re-run on clean servers. Keep that list honest: remove an item only after testing it.
- The original per-guide branches (`frappe-14-installation`, `frappe-15-installation`, `post-installation-config`) are kept as an archive of the pre-site text; do not edit them. `licensing-guide` is intentionally not published: it covers protecting a commercial installer and stays on its branch.
