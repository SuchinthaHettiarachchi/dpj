# DPJ Group – prototype site (wireframe / blueprint)

A static HTML, CSS and JavaScript site with no build step. Upload this folder as it is.

## Deploy to Vercel

**Option A, browser only:** sign in at vercel.com, choose **Add New → Project**, then drag this `site` folder onto the upload area.
Framework preset: **Other**. Leave the build command empty. Output directory: `./`.

**Option B, CLI:** from inside this folder, run:

    npx vercel        # preview URL
    npx vercel --prod # production URL

## What this preview is (and isn't)
- **Content is placeholder.** Anything marked "to confirm" still needs DPJ's real text, photos, logo and contacts. Most of it lives in `assets/js/data.js`.
- **Photos are free Unsplash stock images.** They load from images.unsplash.com and are defined in the `POOLS` list in `assets/js/site.js`. Replace them with DPJ's own photos before launch.
- **Forms are simulated.** Contact enquiries show the success screen, but nothing is sent. Email delivery is wired up in the build phase.
- **Search engines are blocked.** `robots.txt`, `<meta name="robots" content="noindex">` and the `X-Robots-Tag` header in `vercel.json` all stop indexing. Remove all three at launch.

## Demo states (useful in client reviews)
- `projects.html?category=construction|piling|transport|steel` filters the projects
- `projects.html?state=loading` / `?state=empty`
- `contact.html?state=error|sending|success|failure` and `?type=careers` (pre-selects the enquiry type)
- `careers.html?state=empty`, `blog.html?state=empty`, `news.html?state=empty`
- `?nav=scrolled`, `?drawer=open`, `?capture` (everything visible, motion paused)

## Run locally

    python3 -m http.server 5520
Then open http://localhost:5520.
