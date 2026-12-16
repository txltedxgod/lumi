# Lumi — Habit & Goals Dashboard

[English](README.md) · [Українська](README.uk.md)

A zero-dependency habit and goal tracker built with plain HTML, CSS, and ES6 JavaScript. It stores all state locally in `localStorage`, supports English (`en`) and Ukrainian (`uk`), and ships with light and dark themes.

| Light theme | Dark theme |
| --- | --- |
| ![Lumi light theme](dashboard-light.png) | ![Lumi dark theme](dashboard-dark.png) |

## Quick start

Open `index.html` directly in a browser, or serve the directory locally:

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Features

- Daily habit cards with SVG completion rings and streak counters
- 18-week activity heatmap
- Habit detail view with 8-week completion bars
- Bilingual interface (`en` / `uk`) persisted in `localStorage`
- Light and dark themes persisted in `localStorage`
- JSON export and demo data reset in Settings

## Tests

```bash
node --test tests/lumi.test.mjs
```
