# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Docusaurus site (React, docs-only mode) that publishes the Frappe / ERPNext guides on GitHub Pages. All guides live on **one branch** as Markdown/MDX under `docs/`, organised by Frappe version, then by mode (development / production).

| Path | Content |
|---|---|
| `docs/index.mdx` | Home page: renders `src/components/Landing` (hero + one card per version), then mode and version comparison tables and the author note |
| `docs/frappe-14/`, `frappe-15/`, `frappe-16/` | Per version: `development.mdx` (install through `bench start`, developer mode) and `production.mdx` (nginx/supervisor, DNS and port multitenancy, SSL). `_category_.json` sets the sidebar label and order (16 first) |
| `docs/_partials/` | Shared MDX sections imported by the pages: `developer-mode`, `dns-multitenancy`, `port-multitenancy`, `ssl`. Underscore folders are not published as pages. Edit a partial once and all three versions change |
| `src/components/Landing/` | Home page hero and version cards. Version facts (Python/Node/MariaDB) are hard-coded here and in `docs/index.mdx` |
| `src/css/custom.css` | Theme colours, navbar GitHub icon, reading styles. `static/img/` holds `logo.svg`, `favicon.svg` and `social-card.png` (the og:image, 1280x640; also uploaded by hand as the repo's social preview) |
| `docusaurus.config.js` | Site config. `baseUrl` is `/frappe-guides/`, `routeBasePath` is `/`, blog disabled, "last updated" dates on (needs `fetch-depth: 0` in the workflow) |

- Commands: `npm install`, `npm start` (dev server), `npm run build` (must pass before pushing: broken links fail the build).
- Work on `dev`. Pushing `main` runs `.github/workflows/deploy.yml` and publishes to https://xcal1burgtr.github.io/frappe-guides/. Do not push `main` unless asked.
- Adding a version (say Frappe 17): copy a `frappe-NN/` folder, set its `_category_.json` position, change versions/branches/tool versions, then update the navbar and footer in `docusaurus.config.js`, the cards in `Landing`, and the tables in `docs/index.mdx` and `README.md`.
- **MDX gotchas.** In prose, bare `{`, `}` and `<tag>` break the build. Put commands and placeholders like `<server-ip>` inside code fences or backticks. Pages that import partials must be `.mdx`. In `.mdx` files admonition titles must use brackets, `:::warning[Title]`; the space form (`:::warning Title`) renders as raw text there.
- Version facts: 14 = Python 3.10 / Node 16 / MariaDB 10.6; 15 = Python 3.10-3.13 / Node 18 / MariaDB 10.6+; 16 = Python 3.14 (via `uv`) / Node 24 / MariaDB 11.8 (MariaDB's own apt repo on Ubuntu 24.04), PDFs via Chromium. Branches `version-14/15/16` exist in frappe, erpnext, hrms and payments.
- **Verification status (internal, not shown on the site).** The commands were reviewed against the Frappe docs and the GitHub branches on 2026-12-15 but were **not** run end to end on clean servers. The public pages deliberately carry no to-do lists; the home page only says "last reviewed" and links to the issue tracker. Never write "tested" on the site until a clean run has happened. Least verified: the Frappe 16 production page (follows the v15 sequence, `sudo env "PATH=$PATH"` for a `uv`-installed bench), the snap Certbot flow with `bench setup lets-encrypt`, the double `setup production` on 15, the MariaDB 11.8 `apt install` package names, and whether `bench init` picks up the uv Python 3.14.
- The original per-guide branches (`frappe-14-installation`, `frappe-15-installation`, `post-installation-config`) are kept as an archive of the pre-site text; do not edit them. `licensing-guide` is intentionally not published: it covers protecting a commercial installer and stays on its branch.
