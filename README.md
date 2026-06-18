# Yue Ma — Portfolio

Visual / AI / Brand Designer portfolio site built with React + Vite.

**Live Demo:** https://nikk909.github.io/my-dev-card

## Stack

- React 19
- Vite 6
- Pure CSS (Apple-inspired minimal layout)
- i18next — 中文 / English 切换

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:5173/my-dev-card/`

## Build

```bash
npm run build
npm run preview
```

## Award certificate images

High-res originals live in `data/awards/原图/` (gitignored). Run `npm run awards:images` to regenerate watermarked web versions in `data/awards/模糊图/`.

## Structure

- `src/components/` — Sidebar, Profile, Experience, Projects, Education
- `src/i18n/locales/` — 中英文翻译文件（`zh.json` / `en.json`）
- `src/data/content.js` — 非翻译数据（链接、日期等）
- Left sidebar navigation + main content, max width 1700px

## Deploy

Push to `main` triggers GitHub Actions → GitHub Pages (`dist/`).
