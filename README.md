# harsh rao · portfolio

A single static page: `index.html`. No build step, no framework, no dependencies besides Google Fonts.

## Ship it on GitHub Pages

1. Create a public repo named **`<your-github-username>.github.io`**.
2. Upload `index.html` (and this README if you like) to the root of the `main` branch.
3. Add your résumé to the same folder as **`resume.pdf`**.
4. In the repo: **Settings → Pages → Build and deployment → Source: Deploy from a branch → `main` / `(root)` → Save**.
5. Wait a minute, then open `https://<your-github-username>.github.io`.

## The two settings you can change

At the top of the `<script>` near the bottom of `index.html`:

```js
var CONFIG = {
  linkedin: '',          // paste your LinkedIn URL here
  resume: 'resume.pdf'   // file name of your résumé in the repo
};
```

- **LinkedIn** links stay hidden until you paste a URL.
- **Résumé** links hide themselves if `resume.pdf` isn't in the repo, so nothing ever 404s.

## Hidden things

- Click "Harsh Rao" five times: inspect mode.
- "Lights out": an F1 start; tap the instant the lights go out to time your reaction.
- Open the browser console.
