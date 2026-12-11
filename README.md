# Jorge Navarro’s portfolio

My bilingual software engineering and DevOps portfolio at [jorgenavarro.me](https://jorgenavarro.me), built with React and Vite.

## Local development

Use Node.js **26.14.0**. If you use nvm, run `nvm install 26.14.0` and `nvm use 26.14.0`.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. `npm start` also starts the development server.

## Tests and production build

```sh
npm test
npm run build
npm run preview
```

Netlify publishes `dist/`. The redirect in `public/_redirects` lets visitors open or refresh a section directly, including the original `/home`, `/projects`, `/about-me`, and `/contact` URLs. Append `?lang=es` for Spanish.

## Editing the portfolio

Update the English and Spanish projects, employment history, education, and certifications in `src/profile.js`. Skills are grouped in `src/Skills.jsx`. The introduction, hiking interests, and navigation labels live in `src/copy.js`.

Replace `public/resume/jorge-navarro.pdf` to update both the in-page reader and the download. The About and Contact photos are served from `public/photos/`, with captions and alt text in `src/ConferencePhoto.jsx`.
