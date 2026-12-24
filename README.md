# Durgesh Potukuchi: portfolio

My portfolio site. One page in plain HTML, CSS and JavaScript, with no framework and no build step.

## What's inside

| Path | What it does |
| --- | --- |
| `public/index.html` | Page content |
| `public/styles.css` | Styling |
| `public/main.js` | Project cards, drawings, degree timeline |
| `public/icon.svg`, `favicon.ico`, `apple-touch-icon.png` | Site icon for tabs, bookmarks and phones |
| `public/_headers` | Security headers, sent by Cloudflare |
| `wrangler.jsonc` | Cloudflare settings |
| `scripts/` | Checks for the site files and the live headers |
| `.github/workflows/checks.yml` | Runs the checks on every push and pull request |

## Security

- A strict Content-Security-Policy: only the site's own files can load, and inline code is blocked
- No cookies, trackers or third-party scripts. The font is served from this site
- Gitleaks looks for leaked secrets, in every commit
- GitHub Actions are pinned to exact commits and run with read-only access
- The live security headers are compared with `public/_headers` after every push and every Monday

The page makes one outside request, to the public GitHub API, to show when my current projects were last updated.

## Run it

```bash
cd public
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Run the checks

```bash
bash scripts/check-site.sh
bash scripts/check-headers.sh https://portfolio.durgeshpotukuchi.workers.dev
```

## Accessibility

Every drawing has a text description, and animations stay off for visitors who ask their device for less motion.

## Credits

Typeface: [Archivo](https://fonts.google.com/specimen/Archivo), under the SIL Open Font License (`public/fonts/ARCHIVO-LICENSE.txt`).
