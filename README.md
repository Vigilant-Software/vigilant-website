# vigilant-website

The public website for Vigilant Software (vigilantsoftware.io). It is a static
site: plain HTML, CSS and a few lines of JavaScript, built with
[Astro](https://astro.build) and hosted on Cloudflare Workers (static assets).
There is no WordPress, no database and no server code.

## Run it

```
npm install
npm run dev       # preview at http://localhost:4321 while editing
npm run build     # builds the site into dist/ and checks it
npm run flags     # lists everything still unfinished, page by page
```

`npm run build` fails if any internal link, anchor or image is broken.

## Hosting on Cloudflare

In the Cloudflare dashboard: Workers & Pages → Create → Workers → import the
`Vigilant-Software/vigilant-website` repository. Build command `npm run build`.
Everything else (the `dist` folder, the 404 page, preview addresses) is set in
`wrangler.jsonc`. Each push to the production branch deploys; pushes to other
branches get a preview address.

Use Workers, not Pages, and not the retired "Workers Sites". A custom domain on
Workers requires the domain's DNS to be on Cloudflare.

## Where things are

| What | Where |
| --- | --- |
| Phone, address, menu, footer links, every URL | `src/data/site.js` |
| The list of unit pages | `src/data/units.js` |
| Header and footer | `src/components/Header.astro`, `Footer.astro` |
| Page frame (title, description, fonts) | `src/layouts/Base.astro` |
| The one template for unit pages | `src/layouts/UnitLayout.astro` |
| Each page | `src/pages/...` (the folder path is the web address) |
| Blog posts | `src/content/blog/*.md` |
| Blog post template | `src/pages/[slug].astro` |
| Images | `public/images/` |
| Redirects from old WordPress addresses | `public/_redirects` |
| Cloudflare settings | `wrangler.jsonc` |
| Colors and shared styles | `src/styles/global.css`, `pages.css` |

Web addresses match the old WordPress site wherever a page carried over.

## Add a blog post

Copy `src/content/blog/how-hospitals-are-reducing-clabsi-rates-with-one-simple-change.md`,
rename it, and edit it. The file name becomes the web address, so a migrated
post must keep its old WordPress slug. The top of the file sets:

- `title`, `description` (also the search-result text, keep it under 155 characters), `date`, `category`
- `author` (optional)
- `cta`: `iv` for the IV Verify free-trial box, `or` for the OR Verify demo box, `none` for neither.
  An OR post must not carry the IV Verify box, and the reverse.
- `sources`: the numbered sources shown at the bottom

The post appears on `/blogs/` and on its category page with no other change.
`docs/blog-migration.md` lists the posts still to move and what to check in each.

## Add or change a unit page

Every unit page uses `UnitLayout.astro`. The layout sets the order of the
sections and supplies the free-trial band, the "Other units" links and the demo
band. A unit page only fills in its own sections (hero, benefits, how it works,
labels, more labels, quote, FAQ).

To add a unit: add a line to `src/data/units.js`, then copy an existing unit
folder under `src/pages/our-solutions/intensive-care-units/` and edit it.

## Placeholders and launch

Anything in `[SQUARE BRACKETS]` on a page is unfinished. While `launched` is
`false` in `src/data/site.js`, every page tells search engines not to index it.
The build refuses to run with `launched: true` while placeholders, unconnected
forms or missing files remain. See `docs/launch-checklist.md`.
