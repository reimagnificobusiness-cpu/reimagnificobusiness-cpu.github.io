# My Blog

Astro + Markdown. Free hosting on GitHub Pages.

## First-time setup
1. Edit `src/site.ts` (title, description, author) and `astro.config.mjs` (`site` URL).
2. `npm install`, then `npm run dev` and open http://localhost:4321.
3. Create a GitHub repo named `YOUR-USERNAME.github.io`, then:
   ```
   git init && git add -A && git commit -m "chore: initial blog"
   git branch -M main
   git remote add origin git@github.com:YOUR-USERNAME/YOUR-USERNAME.github.io.git
   git push -u origin main
   ```
4. In the repo on GitHub: Settings > Pages > Source: **GitHub Actions**. Every push to `main` now deploys.

Using Cloudflare Pages or Netlify instead? Delete `.github/workflows/deploy.yml`, connect the repo, build command `npm run build`, output folder `dist`.

## Publishing
Add a file to `src/content/blog/`, commit, push. See `CLAUDE.md` for the post format.

### Game reviews
1. Copy `src/content/blog/games/_game-review-template.md` into the same folder.
2. Rename it after the game, e.g. `hollow-knight.md` (no leading `_`).
3. Fill in the fields and answer the questions. The `<!-- -->` notes never appear on the site.
4. Preview with `npm run dev`. Set `draft: false` when it is ready to go live.

### Movie and series reviews
Same steps, using `src/content/blog/movies-and-series/_movie-series-review-template.md`.
Set `category` to `movies` or `series`.
