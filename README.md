# Andrew Sabry — Filmmaker portfolio

Live at https://andrewsabry668-ai.github.io/

A static portfolio site for Andrew Sabry: video work for clinics and hospitals in Egypt and the UAE.
The page is plain HTML, one stylesheet, one small script and local media files. No build step, no
frameworks, no external requests except the Instagram links and the WhatsApp link.

## What's inside

```
index.html          the page
styles.css          all styling (the same design as the hosted version)
app.js              click-to-play: each card shows its poster until someone taps play
favicon.svg         gold "AS" mark
assets/videos/      11 MP4s (59 MB total)
assets/posters/     one JPEG poster per video
assets/fonts/       the site's fonts (GT America, Season Mix, Aime, Melange, PfKufi, PfSans)
```

Videos are 9:16 reels. The player uses the browser's native controls, so they work on phones,
tablets and desktop without any player library.

## Preview locally

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

Opening `index.html` straight from disk also works, but a local server is closer to how it will
behave online.

## Publish on GitHub Pages

1. Create a repository under your account, for example `portfolio`.
2. Push this folder to it:

   ```bash
   git remote add origin https://github.com/<your-username>/portfolio.git
   git branch -M main
   git push -u origin main
   ```

3. In the repository: **Settings → Pages → Source: Deploy from a branch → Branch: `main`, folder `/ (root)`**.
4. The site appears at `https://<your-username>.github.io/portfolio/`
   (or at `https://<your-username>.github.io/` if the repository is named `<your-username>.github.io`).

GitHub Pages limits: 1 GB per published site and 100 MB per file. This site is about 60 MB, and the
largest single file is about 13 MB, so it fits with plenty of room.

## Editing

- Text and layout live in `index.html`.
- Colours and spacing are CSS variables at the top of `styles.css`.
- To swap a video, replace the file in `assets/videos/` and update the matching
  `data-video` in `index.html` (and the poster in `data-poster`).
