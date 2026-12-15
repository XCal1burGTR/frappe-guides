# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

This repo is documentation only (no build, lint or tests). `main` holds just `README.md`, an index of the guides. Each guide lives on its **own branch with its own history**, not on `main`:

| Branch | Guide |
|---|---|
| `frappe-14-installation` | Frappe / ERPNext v14 installation |
| `frappe-15-installation` | Frappe / ERPNext v15 installation |
| `post-installation-config` | Post-installation configuration |
| `licensing-guide` | Licensing guide for the automated Frappe install |

- To edit a guide, `git checkout <branch>` first; editing on `main` changes only the index.
- Do not merge guide branches into each other or into `main`: they are deliberately independent. When adding a guide, create a new branch and add a row to the table in `README.md` on `main` (its links are relative `../../tree/<branch>` GitHub links).
