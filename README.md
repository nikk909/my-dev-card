# Yue Ma — Portfolio

**Live:** https://nikk909.github.io/my-dev-card

## Stack

- React 19 + Vite 6
- Pure CSS
- i18next (中文 / English)
- GSAP + ScrollTrigger
- GitHub Actions → GitHub Pages

## Fork & deploy

1. **Fork** this repo and clone it locally.
2. **`npm install`** then **`npm run dev`** — open `http://localhost:5173/<your-repo-name>/`.
3. Set **`base`** in `vite.config.js` to `/<your-repo-name>/` (must match the forked repo name).
4. Replace your content:
   - `src/data/content.js` — contact, dates, links
   - `src/i18n/locales/zh.json` & `en.json` — copy text
   - `data/picture/avatar.jpg` — avatar
   - `src/data/awards.js` + `data/awards/模糊图/` — award images (optional)
5. On GitHub: **Settings → Pages → Source → GitHub Actions**.
6. Push to **`main`** — the workflow builds `dist/` and deploys automatically.

Your site will be at `https://<username>.github.io/<repo-name>/`.
