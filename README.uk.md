# Lumi

[English](README.md) · [Українська](README.uk.md)

[![CI](https://github.com/txltedxgod/lumi/actions/workflows/ci.yml/badge.svg)](https://github.com/txltedxgod/lumi/actions/workflows/ci.yml)
![License: MIT](https://img.shields.io/badge/License-MIT-3DA639.svg)

Трекер звичок і цілей без зовнішніх залежностей на чистому HTML, CSS та ES6-модулях із серіями, тепловою картою, SVG-індикаторами та збереженням у `localStorage`.

![Lumi light theme](dashboard-light.png)
![Lumi dark theme](dashboard-dark.png)

## Ключові особливості

- **Без зовнішніх залежностей** — чистий HTML, CSS та vanilla JS (`app.js`, `index.html`).
- **Двомовний інтерфейс EN/UK** — світла тема за замовчуванням із темною темою, заставкою Вітаю / Welcome та збереженням у `localStorage`.
- **Робота офлайн** — серії, щоденні відмітки та експорт/імпорт JSON локально.
- **Покриття тестами** — перевірено через `node --test tests/lumi.test.mjs`.

---

## Архітектура

```mermaid
flowchart LR
    UI[index.html] --> JS[app.js Стан і SVG]
    JS --> LS[(localStorage)]
    JS --> EXP[Експорт / Імпорт JSON]
```

## Структура проєкту

```text
app.js
dashboard-dark.png
dashboard-light.png
index.html
new-habit.png
settings.png
tests/ (lumi.test.mjs)
```

## Швидкий старт

```bash
python -m http.server 8080
```

## Тестування

```bash
node --test tests/*.test.mjs
```

## Ліцензія

[MIT](LICENSE)
