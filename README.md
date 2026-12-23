# A Christmas Gift for My Bibi

A romantic, seven-chapter Christmas experience with persistent background music, bottom-dot chapter navigation, responsive galleries, interactive compliments, and an animated letter.

## Project structure

- `src/App.jsx` — chapter navigation, shared page shell, and persistent audio.
- `src/components/` — reusable navigation, music, gallery, letter, and decoration components.
- `src/sections/` — chapter presentation.
- `src/data/giftContent.js` — editable chapter copy, compliments, and mappings to the supplied media.
- `src/resources/` — supplied chapter-specific photos and video.
- `src/styles.css` — responsive styling, motion, and reduced-motion support.

## Run locally

```sh
npm install
npm run dev
```

Create a production build with `npm run build`, or preview it with `npm run preview`.

The background song is kept in the project root and bundled locally. Browsers may block autoplay; music will retry after the first interaction and can be controlled from the floating music button.
