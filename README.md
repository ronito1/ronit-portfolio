# Ronit Pathak — Portfolio

Single-page portfolio for Ronit Pathak, AI Engineering Lead (LLM systems, RAG, AI infrastructure).

Plain HTML, CSS and JavaScript. No framework, no build step, no dependencies.

## Structure

```
index.html                     the page
assets/css/styles.css          design tokens and all styles
assets/js/main.js              hero typing, pipeline pulse, active nav link
assets/favicon.svg
assets/Ronit_Pathak_Resume.pdf résumé linked from the nav and contact section
```

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000   # then visit http://localhost:8000
```

## Deploy

Any static host works (Vercel, Netlify, GitHub Pages). For GitHub Pages: Settings → Pages → deploy from the
`main` branch, root folder.

## Updating content

- **Work, projects, skills:** edit the matching section in `index.html`.
- **Résumé:** replace `assets/Ronit_Pathak_Resume.pdf`, keeping the file name.
- **LinkedIn:** the button is commented out in the contact section of `index.html`. Add the profile URL and
  uncomment it.

## Design

"Screen & Printout": black terminal-screen bands for the live parts (intro, projects, contact) and white
continuous-feed printout bands for the record (approach, work log, skills). Neon blue marks live signal only.
Type: Doto (name), IBM Plex Sans (text), IBM Plex Mono (labels and data). Respects `prefers-reduced-motion`.
