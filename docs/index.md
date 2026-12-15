---
slug: /
title: Frappe Guides
sidebar_position: 1
---

# Frappe Guides

Step-by-step guides for installing and configuring Frappe Framework and ERPNext on an Ubuntu server.

| Guide | Use it when |
|---|---|
| [Frappe / ERPNext 14 on Ubuntu 22.04](install/frappe-14-ubuntu-22-04) | You need version 14 on a fresh Ubuntu 22.04 LTS server |
| [Frappe / ERPNext 15 on Ubuntu 24.04](install/frappe-15-ubuntu-24-04) | You need version 15 on a fresh Ubuntu 24.04 LTS server |
| [Post-installation configuration](post-install/configuration) | Bench already runs and you want developer mode, production, multitenancy or SSL |

:::info Review status
Reviewed on 2026-12-15 against the current Frappe documentation. The commands have **not** been re-run end to end on clean servers yet. Each guide lists what to double-check.
:::

## Before you start

- Use a fresh server and a **non-root user with sudo**. Frappe should not be installed as root.
- Run the steps in order. Several later steps assume the earlier ones finished.
- Copy each code block with the button at its top-right corner.
