# Lumi

[English](README.md) · [Українська](README.uk.md)

[![CI](https://github.com/txltedxgod/lumi/actions/workflows/ci.yml/badge.svg)](https://github.com/txltedxgod/lumi/actions/workflows/ci.yml)
![License: MIT](https://img.shields.io/badge/License-MIT-3DA639.svg)

Zero-dependency habit and goal tracker in plain HTML, CSS, and ES6 modules with streaks, heatmaps, inline SVG progress rings, and `localStorage` persistence.

![Lumi light theme](dashboard-light.png)
![Lumi dark theme](dashboard-dark.png)

## Highlights

- **Zero runtime dependencies** — pure HTML, CSS, and vanilla JS (`app.js`, `index.html`).
- **Bilingual EN/UK UI** — light theme default with dark toggle, Welcome / Вітаю splash, and `localStorage` persistence.
- **Offline-first** — streaks, daily check-ins, and JSON export/import stored locally.
- **Unit tested** — verified with `node --test tests/lumi.test.mjs`.

---

## Architecture

```mermaid
flowchart LR
    UI[index.html] --> JS[app.js State & SVG Rings]
    JS --> LS[(localStorage)]
    JS --> EXP[JSON Export / Import]
```

## Project layout

```text
app.js
dashboard-dark.png
dashboard-light.png
index.html
new-habit.png
settings.png
tests/ (lumi.test.mjs)
```

## Quick start

```bash
python -m http.server 8080
```

## Testing

```bash
node --test tests/*.test.mjs
```

## License

[MIT](LICENSE)
