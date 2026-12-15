# Frappe Guides

Installation and production guides for Frappe / ERPNext versions 14, 15 and 16, published as a website:
https://xcal1burgtr.github.io/frappe-guides/

Every version has a **Development** guide (install, `bench start`, developer mode) and a **Production** guide (nginx, supervisor, multitenancy, SSL).

| Frappe | Ubuntu | Development | Production |
|---|---|---|---|
| 14 | 22.04 | `docs/frappe-14/development.mdx` | `docs/frappe-14/production.mdx` |
| 15 | 24.04 | `docs/frappe-15/development.mdx` | `docs/frappe-15/production.mdx` |
| 16 | 24.04 | `docs/frappe-16/development.mdx` | `docs/frappe-16/production.mdx` |

Shared sections (developer mode, DNS and port multitenancy, SSL) live in `docs/_partials/` and are imported into each page.

The licensing guide for the automated installer is **not** published on the site. It stays on the `licensing-guide` branch.

## Develop

```bash
npm install
npm start        # dev server with live reload
npm run build    # production build into build/
```

Work on `dev`. A push to `main` builds and deploys the site to GitHub Pages (`.github/workflows/deploy.yml`).

## Author

Written and maintained by [XCal1burGTR](https://github.com/XCal1burGTR) ([more projects](https://github.com/XCal1burGTR?tab=repositories)).

If the guides saved you time, **star the repo** so others can find them. If a command fails on your server, [open an issue](https://github.com/XCal1burGTR/frappe-guides/issues) with your Ubuntu and Frappe versions.
