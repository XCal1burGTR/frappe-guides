---
slug: /
title: Frappe Guides
sidebar_position: 1
---

# Frappe Guides

Step-by-step guides for installing and running Frappe Framework and ERPNext on an Ubuntu server. Pick your Frappe version, then follow **Development** for a working bench on your machine or **Production** to serve it for real.

| Frappe version | Ubuntu | Development | Production |
|---|---|---|---|
| **14** | 22.04 LTS | [Install, run `bench start`, developer mode](frappe-14/development) | [nginx, supervisor, multitenancy, SSL](frappe-14/production) |
| **15** | 24.04 LTS | [Install, run `bench start`, developer mode](frappe-15/development) | [nginx, supervisor, multitenancy, SSL](frappe-15/production) |
| **16** | 24.04 LTS | [Install, run `bench start`, developer mode](frappe-16/development) | [nginx, supervisor, multitenancy, SSL](frappe-16/production) |

## Which mode do I need?

| | Development | Production |
|---|---|---|
| Purpose | Build and test on your own machine or a test server | Serve real users |
| Started with | `bench start` | supervisor and nginx, started on boot |
| Developer mode | On, so DocType changes are saved to the app repo | **Off** |
| Port | 8000 | 80 and 443 |
| Order | Do this first | Do this after the development setup |

Both modes share the same install. The **Production** page of each version continues from where **Development** ends.

## What differs between versions

| | 14 | 15 | 16 |
|---|---|---|---|
| Python | 3.10 (system) | 3.10 to 3.13 (system 3.12) | 3.14 (installed with `uv`) |
| Node.js | 16 | 18 | 24 |
| MariaDB | 10.6 | 10.11 | 11.8 (MariaDB's own apt repo) |
| Bench installed with | system `pip` | system `pip` with `--break-system-packages` | `uv tool install` |
| PDFs | wkhtmltopdf | wkhtmltopdf | Chromium (bundled) |

:::info Review status
Reviewed on 2026-12-15 against the current Frappe documentation and the `version-14`, `version-15` and `version-16` branches on GitHub. The commands have **not** been re-run end to end on clean servers yet. Each guide ends with a "Still to verify" list.
:::

## Before you start

- Use a fresh server and a **non-root user with sudo**. Frappe should not be installed as root.
- Run the steps in order. Several later steps assume the earlier ones finished.
- Copy each code block with the button at its top-right corner.

## About the author

These guides are written and maintained by **[XCal1burGTR](https://github.com/XCal1burGTR)**. See more projects on [GitHub](https://github.com/XCal1burGTR?tab=repositories).

:::tip Did this save you time?
- **[Star the repo](https://github.com/XCal1burGTR/frappe-guides)** so other people can find the guides.
- **[Report a mistake](https://github.com/XCal1burGTR/frappe-guides/issues)** if a command fails on your server. Include your Ubuntu and Frappe versions. Real test results are what move steps off the "Still to verify" lists.
:::
