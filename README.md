# FDM.SU — сайт Minecraft-сервера Freedom

Статический сайт Minecraft-сервера **FDM.SU (Freedom)**, перенесённый на GitHub Pages.

- **Сайт:** https://ryletik100.github.io/fdm-minecraft-website/
- **Репозиторий:** https://github.com/Ryletik100/fdm-minecraft-website

## О проекте

Одностраничное приложение (SPA) с лендингом сервера и отдельными страницами «О сервере» и «Правила».
Сборка перенесена с исходного хостинга и адаптирована под размещение в подпапке GitHub Pages.

- **Версия сервера:** 1.21.10
- **Поддерживаемые версии:** с 1.7 по 26.3
- **IP для подключения:** `go.fdm.su`
- **Магазин:** https://fdm.trademc.org/

### Страницы

| Маршрут  | Описание |
|----------|----------|
| `/`      | Главная: логотип Freedom, IP сервера с кнопкой копирования, онлайн, особенности, кланы, график онлайна, соцсети |
| `/about` | О сервере: история, кланы и участники |
| `/rules` | Правила сервера |

### Соцсети сервера

- Telegram — https://t.me/fd_minec_comments
- VK — https://vk.ru/fd_minec
- Discord — https://discord.gg/GQrUQKW4xa
- MAX — https://max.ru/join/rmM-n0uWRx37Mi2OF-lM5UXaVCfybX5Fp4UwGACc3N4

## Структура репозитория

```
.
├── index.html              # точка входа SPA
├── 404.html                # фолбэк GitHub Pages для прямых заходов на /about, /rules и др.
├── favicon.ico             # иконка сайта (16/32/48 px)
├── favicon.png             # иконка сайта (64 px)
├── robots.txt              # разрешает индексацию
├── .nojekyll               # отключает обработку Jekyll на GitHub Pages
├── README.md
└── assets/
    ├── index-*.js          # JS-бандл приложения (React + React Router, сборка Vite)
    ├── index-*.css         # стили приложения (Tailwind CSS)
    ├── freedom-logo.png    # логотип FREEDOM
    ├── og-image.png        # картинка для Open Graph / Twitter
    ├── vanilla-epoch.jpg   # изображение на главной
    └── icons/
        ├── telegram.svg
        ├── vk.svg
        ├── discord.png
        └── max.png         # логотипы приложений для кнопок соцсетей
```

## Локальный предпросмотр

Сайт — статика, сборка не требуется. Запустите любой статический сервер в корне репозитория, например:

```bash
python -m http.server 8000
```

и откройте в браузере `http://localhost:8000/`.

> Часть путей в JS-бандле абсолютные (`/fdm-minecraft-website/assets/...`), потому что сайт рассчитан на размещение в подпапке `/fdm-minecraft-website/` (как на GitHub Pages). Для локального просмотра надёжнее разместить папку проекта по этому же префиксу на локальном сервере.

## Публикация

GitHub Pages публикует сайт из ветки `main`, каталог `/`.

Адрес: **https://ryletik100.github.io/fdm-minecraft-website/**

### Как вносить правки

- При изменениях JS-бандла и CSS-файлов их имена содержат хеш контента (`index-<hash>.js`, `index-<hash>.css`) для сброса кеша браузеров. При обновлении этих файлов нужно синхронно обновить ссылки на них в `index.html` и `404.html`.
- После `git push` в `main` GitHub Pages пересобирает сайт автоматически (обычно 1–3 минуты).

## Технологии

- React + React Router (SPA, маршруты `/`, `/about`, `/rules`, `basename: /fdm-minecraft-website`)
- Vite-сборка (production-бандл в `assets/`)
- Tailwind CSS (скомпилированные стили)
- Шрифт Press Start 2P (Google Fonts)
- GitHub Pages

## Особенности переноса

- Все упоминания исходного хостинга удалены: скрипты, телеметрия, внешние ссылки и метаданные.
- Внешние изображения перенесены в репозиторий (`assets/vanilla-epoch.jpg`, `assets/og-image.png`).
- В блоке соцсетей используются настоящие логотипы приложений; карточка Nyx удалена.
- Приложение адаптировано под подпапку GitHub Pages: в роутер добавлен `basename`, добавлен `404.html`, пути к ассетам относительные.
- Логотип Freedom в заголовках заменяет текстовые надписи и имеет собственные классы размеров (`.hero-logo`, `.about-logo`).

## Права

Контент, название и логотипы FDM.SU принадлежат владельцам сервера. Minecraft — торговая марка Mojang Studios / Microsoft.
