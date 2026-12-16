# Lumi — Habit & Goals Dashboard

[English](README.md) · [Українська](README.uk.md)

A zero-dependency habit and goal tracker built with plain HTML, CSS, and ES6 JavaScript. It stores all state locally in `localStorage`, supports English (`en`) and Ukrainian (`uk`), and defaults to a light monochrome theme with dark mode preserved.

| Light theme | Dark theme |
| --- | --- |
| ![Lumi light theme](dashboard-light.png) | ![Lumi dark theme](dashboard-dark.png) |

## Quick start

Open `index.html` directly in a browser, or serve the directory over HTTP:

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

No build step or external runtime dependencies are required.

## Features

- **Daily habit cards**: SVG completion rings, 30-day completion rate, current streak counters, and one-click check-offs
- **18-week activity heatmap**: Rolling completion density grid across all habits
- **Habit detail view**: Current/best streak, 30-day rate, total check-ins, and an 8-week bar breakdown
- **Statistics view**: Overall completion ranking and aggregate activity heatmap
- **Bilingual UI (`en` / `uk`)**: Instant switching with `localStorage` persistence and automatic fallback to `en` for unsupported stored values
- **Light & dark themes**: Light theme by default (`data-theme="light"`), toggleable with `localStorage` persistence
- **First-visit splash screen**: Displays `Welcome` / `Вітаю` once per browser profile, dismissible via click, tap, or `Escape`, and respects `prefers-reduced-motion`
- **Data management**: Export habits as `lumi-habits.json` or reset demo data in Settings

## Local storage keys

| Key | Purpose |
| --- | --- |
| `lumi.habits.v1` | Serialized habit list and daily completion logs |
| `lumi.theme` | Active theme (`light` or `dark`) |
| `lumi.locale` | Active UI language (`en` or `uk`) |
| `lumi.name` | Optional display name for greetings |
| `lumi.welcomed` | Tracks whether the initial welcome splash was dismissed |

## Tests & checks

Requires Node.js 20+ (tested on Node 22 in CI):

```bash
node --check app.js
node --test tests/*.test.mjs
```

## License

[MIT](LICENSE)
