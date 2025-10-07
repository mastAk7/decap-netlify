# Decap CMS + Netlify Demo (React + Vite)

A tiny example showing how to edit content with Decap CMS and have it committed back to your Git repo via Netlify Identity + Git Gateway.

## Quick start (local)
```bash
npm i
npm run dev
# open http://localhost:5173
# admin UI will not log in locally until deployed + Identity enabled
```

## Deploy to Netlify
1. Push this folder to a new GitHub repo.
2. In Netlify: **New site from Git** → choose repo → build command `npm run build` → publish dir `dist`.
3. After first deploy, in Netlify dashboard:
   - **Identity → Enable Identity**
   - Identity **Registration**: set **Invite only**
   - **Invite** your two editor emails
   - **Services → Git Gateway → Enable Git Gateway**
4. Visit `https://YOUR_SITE/admin/` and log in with the invited email.
5. Create/edit posts → changes are **commits** in `content/posts`.

## Where content lives
- Markdown files in `content/posts/*.md`
- Uploaded images in `public/uploads/*`

## How the site reads posts
- Vite imports Markdown at build time via `import.meta.glob` (see `src/lib/posts.js`).
- Frontmatter is parsed with `gray-matter`.

## Notes
- The admin UI writes to the repo; redeploys won’t overwrite your edits.
- To restrict editors to exactly two people: keep Identity “Invite only” and only invite those two emails.
