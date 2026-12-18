# Blog project

A personal blog built with Astro and Markdown. Topics: reviews of movies, series and games, book recommendations, and updates on books I am writing.

## Commands
- `npm install` once, then `npm run dev` to preview at http://localhost:4321
- `npm run build` must pass before any commit that touches code or config

## Writing a post
- Create `src/content/blog/<kebab-case-slug>.md`; the filename becomes the URL.
- Game reviews go in `src/content/blog/games/`, copied from `_game-review-template.md` there (URL: `/blog/games/<slug>/`). Files starting with `_` are templates and never published.
- Movie and series reviews go in `src/content/blog/movies-and-series/`, copied from `_movie-series-review-template.md` there; set `category` to `movies` or `series`.
- Required frontmatter: `title`, `description` (one sentence), `date` (YYYY-MM-DD), `category`.
- `category` is one of: movies, series, games, books, writing. Categories live in `src/site.ts`.
- Optional: `rating` (0 to 10, reviews only) and `draft: true` (hidden from production).
- Reviews: spoiler-free opening, then "What worked", "What did not", "Verdict".
- Writing updates: category `writing`, mention word count or milestone when I give one.
- Voice: first person, conversational, plain. Do not invent opinions, ratings or plot details. Ask me, or use only my notes.

## Git rules
- Make small, focused commits using conventional commits: `feat:` new post or feature, `fix:`, `docs:`, `chore:`.
- Example: `feat: add review of <title>`.
- Push only feature branches, never `main`. I review the branch on GitHub and merge it into `main` myself.
- After every push, open a pull request into `main` with `gh pr create` (or check the branch's existing open PR picks up the new commits). Never merge PRs; I review and merge them.
- Put each update on its own branch. Reuse a branch you already created when the new update is on a similar topic.
- Work on `main` for posts. Use a branch (`feat/<name>`) for design or code changes.
- Never commit `.env`, `node_modules`, `dist`, or `.astro`.
- Never set `draft: false` on a post unless I say it is ready to publish.
