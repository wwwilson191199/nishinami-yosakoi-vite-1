# Nishinami Yosakoi (西波 よさこい チーム) — React + Vite Website

Official bilingual (`EN | VI`) website for **Nishinami Yosakoi**, refactored from the standalone single-file HTML archive into a clean, modular React + Vite project ready for **Vercel**.

## Project Structure

```text
nishinami-yosakoi-vite/
├── public/
│   └── images/
│       ├── hero.jpg                 # 1920px full-team hero photo
│       ├── crest.png                # Official white brush-circle crest
│       ├── emblem.png               # Official pomelo-leaf & blossom emblem
│       └── era/                     # All 9 "Nishi era 2026" dance photos
│           ├── hac_rua.jpg
│           ├── ishin.jpg
│           ├── yamatodamashii.jpg
│           ├── genpei.jpg
│           ├── neverland.jpg
│           ├── hitotsu.jpg
│           ├── the_dream.jpg
│           ├── shunpuu.jpg
│           └── bakan_no_kodou.jpg
├── scripts/
│   └── extract-assets.mjs           # One-command extractor for your 1.91 MB HTML file
├── src/
│   ├── components/                  # Modular UI sections (Navbar, Hero, About, Gallery, etc.)
│   ├── data/                        # Separated bilingual data (i18n, repertoire, festivals, stages, booking)
│   ├── styles/index.css             # Blue-and-white fantasy theme (Lora + Be Vietnam Pro)
│   ├── App.jsx
│   └── main.jsx
├── .env.example                     # Web3Forms / Formspree env variables
├── vercel.json                      # Immutable image caching + SPA routing
└── vite.config.js
```

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Extract your full-resolution embedded photos & transparent logos:**
   Copy your standalone `nishinami_yosakoi_local_hd.html` into this folder (it is git-ignored so it won't bloat your repo) and run:
   ```bash
   npm run extract-assets
   ```
   *(Clean gradient/vector placeholder images are pre-included so `npm run dev` works right away even before extraction.)*

3. **Wire up live email delivery (Web3Forms or Formspree):**
   - Copy `.env.example` to `.env`
   - Enter `nishinami.cva@gmail.com` at [https://web3forms.com](https://web3forms.com) to receive a free Access Key, then set:
     ```env
     VITE_WEB3FORMS_KEY=your_access_key_here
     ```
   - *(Or set `VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/your_id` if you prefer Formspree.)*

4. **Run locally:**
   ```bash
   npm run dev
   ```

5. **Deploy to Vercel:**
   Push to GitHub and import into Vercel (Framework Preset: **Vite**), adding `VITE_WEB3FORMS_KEY` under **Project Settings → Environment Variables**.
