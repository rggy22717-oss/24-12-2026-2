# ContainerLab — контейнеризация учебного веб-проекта

Полноценный адаптивный учебный сайт на HTML, CSS и JavaScript, который предназначен для раздачи Nginx внутри Docker-контейнера.

## Быстрый запуск
```bash
docker build -t web-demo .
docker run --rm -p 8080:80 web-demo
```
Откройте http://localhost:8080. Альтернативно: `docker compose up --build`.

## Файлы
- `index.html` — сайт и навигация.
- `styles.css` — адаптивный интерфейс.
- `app.js` — меню, интерактивный чек-лист, копирование команд.
- `Dockerfile` — Nginx Alpine и копирование сайта.
- `.dockerignore` — исключения контекста сборки.
- `compose.yaml` — запуск с портом 8080:80.
- `tests/smoke-check.js` — 10 проверок структуры и конфигурации.
- `REPORT.md` — текстовый отчёт.

## Проверка
`node tests/smoke-check.js`

Для фактической сборки необходим установленный Docker Engine. Подробности — в REPORT.md.
