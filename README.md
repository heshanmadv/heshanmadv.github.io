# Vimuktha Heshan — portfolio ("The Control Plane")

Static site: plain HTML, CSS and vanilla JS. No build step, no backend.

```
index.html
css/styles.css
js/main.js          <- all content lives in the DATA object at the top
assets/             photo.jpg, cv.pdf, favicon.svg, og-image.png
```

## Placeholders to replace

| Where | Placeholder | What to put |
|---|---|---|
| `js/main.js` → `DATA.links.linkedin` | `YOUR_LINKEDIN_URL` | your LinkedIn profile URL |
| `js/main.js` → `DATA.links.github` | `https://github.com/heshanmadv` | **verify** (built from the handle printed on the CV) |
| `js/main.js` → Developer Platform project | `YOUR_GITHUB_URL_DEVELOPER_PLATFORM` | repo URL |
| `js/main.js` → LevelUp project | `YOUR_GITHUB_URL_LEVELUP`, `YOUR_VIDEO_URL_LEVELUP` | repo + demo video URLs |
| `js/main.js` → Nexi SCMS project | `YOUR_GITHUB_URL_NEXI_SCMS` | repo URL |
| `js/main.js` → `DATA.contact.formEndpoint` | `YOUR_FORM_ID` | Formspree form ID (until then the form opens the visitor's mail app) |
| `index.html` (canonical, og:*, twitter:*, JSON-LD) | `YOUR_USERNAME` | your GitHub username (search the file for `YOUR_`) |
| `index.html` JSON-LD `sameAs` | `YOUR_LINKEDIN_URL` | same LinkedIn URL |

Placeholder links render as dashed, disabled buttons and show a toast if clicked, so nothing 404s.

## Publish on GitHub Pages

1. Create a public repo named `YOUR_USERNAME.github.io`.
2. From this folder: `git init`, `git add .`, `git commit -m "Portfolio"`, `git branch -M main`,
   `git remote add origin https://github.com/YOUR_USERNAME/YOUR_USERNAME.github.io.git`, `git push -u origin main`.
3. Repo → Settings → Pages → Source: "Deploy from a branch" → Branch `main`, folder `/ (root)` → Save.
4. Wait about a minute, then open `https://YOUR_USERNAME.github.io/`.

## Local preview

Open `index.html` directly, or serve the folder (`python -m http.server`).
