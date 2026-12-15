# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Docusaurus site (React, docs-only mode) that publishes the Frappe / ERPNext guides on GitHub Pages. All guides live on **one branch** as Markdown/MDX under `docs/`, organised by Frappe version, then by mode (development / production).

| Path | Content |
|---|---|
| `docs/index.md` | Home page: version/mode matrix and what differs between versions |
| `docs/frappe-14/`, `frappe-15/`, `frappe-16/` | Per version: `development.mdx` (install through `bench start`, developer mode) and `production.mdx` (nginx/supervisor, DNS and port multitenancy, SSL). `_category_.json` sets the sidebar label and order |
| `docs/_partials/` | Shared MDX sections imported by the pages: `developer-mode`, `dns-multitenancy`, `port-multitenancy`, `ssl`. Underscore folders are not published as pages. Edit a partial once and all three versions change |
| `docusaurus.config.js` | Site config. `baseUrl` is `/frappe-guides/`, `routeBasePath` is `/`, blog disabled |

- Commands: `npm install`, `npm start` (dev server), `npm run build` (must pass before pushing: broken links fail the build).
- Work on `dev`. Pushing `main` runs `.github/workflows/deploy.yml` and publishes to https://xcal1burgtr.github.io/frappe-guides/. Do not push `main` unless asked.
- Adding a version (say Frappe 17): copy a `frappe-NN/` folder, set its `_category_.json` position, change versions/branches/tool versions, and add rows to the tables in `docs/index.md` and `README.md`.
- MDX gotcha: in prose, bare `{`, `}` and `<tag>` break the build. Put commands and placeholders like `<server-ip>` inside code fences or backticks. Pages that import partials must be `.mdx`.
- Version facts: 14 = Python 3.10 / Node 16 / MariaDB 10.6; 15 = Python 3.10-3.13 / Node 18 / MariaDB 10.6+; 16 = Python 3.14 (via `uv`) / Node 24 / MariaDB 11.8 (MariaDB's own apt repo on Ubuntu 24.04), PDFs via Chromium. Branches `version-14/15/16` exist in frappe, erpnext, hrms and payments.
- Each guide ends with a "Still to verify" list. The commands were reviewed against the Frappe docs and GitHub branches on 2026-12-15 but **not** re-run on clean servers. Keep that list honest: remove an item only after testing it. The Frappe 16 production page is the least verified.
- The original per-guide branches (`frappe-14-installation`, `frappe-15-installation`, `post-installation-config`) are kept as an archive of the pre-site text; do not edit them. `licensing-guide` is intentionally not published: it covers protecting a commercial installer and stays on its branch.
