# Suhail Raj — Portfolio (React + Vite + Tailwind)

```bash
npm install
npm run dev      # local preview
npm run build    # production build in /dist
```

## Where to edit content
Everything lives in `src/data/` — one file per section. Components only render.

| File | Controls |
|---|---|
| `profile.js` | Name, roles, photo path, email, phone/WhatsApp, LinkedIn, social links |
| `about.js` | About text, stats, skill icons |
| `projects.js` | Films, docs, reels, commercials, social pages (YouTube / Facebook links) |
| `photography.js` | Pinterest pin IDs, board link, your own image files |
| `theatre.js` | Theatre cards and performance videos |
| `publications.js` | Writing areas and article links |
| `documents.js` | PDFs / Google Drive previews |
| `credentials.js` | Certifications |
| `navigation.js`, `contactSection.js` | Menu and contact text |

## Add a video
Paste a new object in `src/data/projects.js`:
```js
{ id: 'my-film', title: 'My Film', role: 'Director', category: 'Documentary',
  type: 'youtube', // or 'facebook-video' / 'facebook-page'
  url: 'https://www.youtube.com/watch?v=XXXXXXXXXXX', description: '...' }
```
Cards open a playable popup. YouTube thumbnails are automatic; for Facebook reels add a `thumbnail` image path (e.g. `/images/thumbs/film.jpg`).

## Add files
- Profile photo → `public/images/profile.jpg`
- Photos → `public/images/photos/` and list in `photography.js`
- CV → `public/documents/Suhail-Raj-CV.pdf`

## Notes
- Facebook/Instagram only embed public posts; if a video won't play, the popup has an "open original" button.
- Pinterest boards can't be embedded, so individual pins are embedded and the board is linked.
