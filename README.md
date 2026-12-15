# Frappe Guides

Installation and configuration guides for Frappe / ERPNext, published as a website:
https://xcal1burgtr.github.io/frappe-guides/ (live once `main` is deployed).

| Guide | File |
|---|---|
| Frappe / ERPNext 14 on Ubuntu 22.04 | `docs/install/frappe-14-ubuntu-22-04.md` |
| Frappe / ERPNext 15 on Ubuntu 24.04 | `docs/install/frappe-15-ubuntu-24-04.md` |
| Post-installation configuration | `docs/post-install/configuration.md` |

The licensing guide for the automated installer is **not** published on the site. It stays on the `licensing-guide` branch.

## Develop

```bash
npm install
npm start        # dev server with live reload
npm run build    # production build into build/
```

Work on `dev`. A push to `main` builds and deploys the site to GitHub Pages (`.github/workflows/deploy.yml`).
