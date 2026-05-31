# CJ Trust Site

Interactive React/Vite webpage for the project "Seeing Isn't Believing."

## Run Locally

The development server is:

```bash
node node_modules/vite/bin/vite.js --host 127.0.0.1
```

Then open:

```text
http://127.0.0.1:5173/
```

If `npm` is available on the machine, these scripts also work:

```bash
npm run dev
npm run build
npm run preview
```

## Content Order

Hero -> Intro -> Main horizontal video -> News article -> Three short videos -> Credits.

The main horizontal video uses `public/assets/videos/main-group-cj.mp4`, copied from `group cj.mp4`.

The short case videos are selected in the case panel as:

1. `old-zhao.mp4`
2. `academic-integrity.mp4`
3. `ai-poisoning.mp4`
