# Ali Boulbaze — portfolio

Personal portfolio of an email security analyst. Built with [Astro](https://astro.build) and TypeScript, hosted on GitHub Pages.

## Edit the content

Almost everything you'll want to change is in **`src/data/site.ts`**:

- name, tagline, email and social links
- the words that pop up in green in the hero (`skills`)
- About text, stats and tools
- Projects, case studies, blog posts
- the "Spot the phish" emails

Styles are in `src/styles/global.css`. The hero animation is `src/scripts/ascii-field.ts`, the game is `src/scripts/phish-game.ts`.

## Run it on your computer

```bash
npm install
npm run dev      # opens http://localhost:4321
npm run build    # checks types and builds to dist/
```

## Deploy

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages.
One-time setup: in the repo, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.

## Security

- Strict Content Security Policy (no inline scripts or styles, no third-party hosts).
- No trackers or analytics.
- External links use `rel="noopener noreferrer"`.
- The hero animation pauses when off screen and respects "reduce motion".
