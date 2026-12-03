# Newspaper

A standalone newspaper plugin for ArcaneMP (Hogwarts Legacy RP), featuring an immersive Daily Prophet-inspired interface.

## Features

- Read newspapers and browse previous editions.
- Create, edit, publish and delete newspapers.
- Collaborate on shared drafts.
- Add photographs and animated GIFs.
- Automatic newspaper layouts and pages.
- Full-screen writing mode.
- In-game editor permissions management.
- Place, teleport to and remotely delete newspaper stands.
- Optimized for minimal server impact.

## Installation

1. Place the `Newspaper` folder inside your server's `resources` directory.
2. Replace the `staffAccountIds` in `config.json` with your own staff account IDs.
3. Customize the configuration to your liking.
4. Start your server.

No external database or additional plugin is required.

## Usage

| Role | Access |
|---|---|
| Players | Press **F** near a newspaper stand. |
| Editors | Use `/newspaper` to access the Editorial Desk. |
| Staff | Use `/newspaper` to access Administration. |

### Placement controls

- **Aim:** Position the newspaper stand.
- **Scroll:** Rotate the object.
- **F:** Confirm placement.
- **Backspace:** Cancel placement.

## Data Storage

- `data/newspaper.json` — Newspapers, drafts, editor permissions and newspaper stand locations.
- `data/media/` — Photographs and GIFs.
- `config.json` — Plugin configuration and staff IDs.

All data is saved automatically and persists after server restarts.

When updating, make sure to keep your `data` folder and `config.json`.
