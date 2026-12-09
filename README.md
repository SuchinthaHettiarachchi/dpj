# DPJ Group – prototype site (Next.js)

The DPJ Group website prototype, built with Next.js (App Router) and plain CSS.

## Run locally

    npm install
    npm run dev        # http://localhost:3000
    npm run build      # production build check

## Where things live

| Path | What it is |
|---|---|
| `app/` | One folder per page. `app/[sub]` is the subsidiary template (construction, piling, transport, steel). `app/projects/[slug]`, `app/blog/[slug]` and `app/news/[slug]` are the detail pages. |
| `components/` | Shared parts: navbar, footer, cards, hero, filters, gallery, contact form. `components/ui.js` has icons, photos and cards. |
| `lib/data.js` | All sample content (subsidiaries, projects, posts, jobs, directors, contact details). This is what the CMS will replace. |
| `lib/assets.js` | Icon paths and the Unsplash stock photo pools. |
| `lib/motion.js` | Scroll reveals, word-by-word headings, count-up numbers, parallax. |
| `styles/` | Design tokens and CSS, loaded in order: tokens, base, components, layout, pages, theme. |
| `public/` | Logo, favicon, robots.txt. |

## Deploy to Vercel

Vercel builds this automatically on every push to `main`. `vercel.json` sets the framework to Next.js.
If the project was first set up as a static site, check **Settings → Build and Deployment** and make sure
Framework Preset is **Next.js** and no Output Directory override is set.

Old `.html` links (for example `/contact.html` or `/project.html?slug=…`) redirect to the new addresses.

## What this preview is (and isn't)
- **Content is placeholder.** Anything marked "to confirm" still needs DPJ's real text, photos, logo and contacts. Most of it lives in `lib/data.js`.
- **Photos are free Unsplash stock images**, listed in `lib/assets.js`. Replace them with DPJ's own photos before launch.
- **Forms are simulated.** Contact enquiries show the success screen, but nothing is sent yet.
- **Search engines are blocked.** `public/robots.txt`, the `robots` metadata in `app/layout.js` and the `X-Robots-Tag` header in `next.config.mjs` all stop indexing. Remove all three at launch.
- **Colours.** Navy blue with the DPJ logo yellow (#FFED0E), set in `styles/tokens.css`. Yellow is only used as a fill or on dark backgrounds.
- **Page transition.** `app/template.js` and the `.pt-` rules in `styles/next.css`.

## Demo states (useful in client reviews)
- `/projects?category=construction|piling|transport|steel` filters the projects
- `/projects?state=loading` / `?state=empty`
- `/contact?state=error|sending|success|failure` and `?type=careers` (pre-selects the enquiry type)
- `/careers?state=empty`, `/blog?state=empty`, `/news?state=empty`
- `?nav=scrolled`, `?drawer=open`, `?capture` (everything visible, motion paused)
