# Working on the Vigilant website

This repository is the public website for Vigilant Software (vigilantsoftware.io). It is built with Astro and hosted on Cloudflare Workers as static assets. Read `README.md` for where things live and how to add pages or blog posts.

People on the Vigilant team ask Claude to make website changes from the Marketing project. Follow this file every time.

## How every change is made

1. **Never commit to `main`.** `main` deploys to production. Create a branch named for the change (for example `update-nicu-faq`), commit there, push, and open a pull request.
2. **Build before pushing.** Run `npm ci` once, then `npm run build`. The build fails on broken links, anchors or images. Fix any failure before you push. Run `npm run flags` to list unfinished placeholders.
3. **The pull request description must include:**
   - what changed, page by page, in plain language
   - every new or changed claim, number, customer name, logo or quote, each marked as one of: **approved**, **needs claims owner**, or **needs documented permission**
   - "Requires Baxter marketing review + Vigilant brand review" if the change touches anything that mentions Baxter
   - the preview address, if Cloudflare posted one for the branch
4. **Tell the person** what you changed, give them the pull request link, and name who needs to approve it. Do not merge your own pull request.
5. **Never set `launched: true`** in `src/data/site.js`, and never attach or change domains, DNS or Cloudflare settings. Fox does those.

## Content rules (these apply to every page, post, alt text, FAQ and meta description)

- **Metrics:** only these four, exactly as written: "95% labeling compliance", "172 minutes saved per clinician per week", "$250K medication-charge uplift per hospital", "100% clinician satisfaction". Do not round them, write "more than" or "up to", give ranges, multiply them, or turn them into ROI. Do not add any other result, savings, time, revenue or percentage figure. If a page needs a number Vigilant doesn't have approved, write `[CLAIMS OWNER: …]` instead.
- **No clinical outcome claims.** Never say or imply that Vigilant products reduce or prevent infections (including CLABSI), medication errors, adverse events or harm, or that they improve patient outcomes or guarantee safety. Describe what the product does in the workflow: it prints labels, works out change dates, and supports the hospital's own policies.
- **No regulatory claims.** Never state or imply FDA clearance or approval, a regulatory classification, endorsement, or "compliance" with a standard or accrediting body.
- **Customers:** hospital names, logos, case studies and quotes need documented permission. If none is on file, use `[CUSTOMER REFERENCE — PERMISSION REQUIRED]`. Never write a quote in anyone's voice, real or invented.
- **Competitors:** no comparisons with, or comments about, named competitors.
- **Nothing of value:** no gifts, meals, or anything of value offered for a purchase, meeting, referral or formulary decision. Changes to the free-trial wording go to counsel.
- **Pricing:** no prices, Baxter pricing, contract terms or account assignments.
- **No patient information** anywhere: not in images, examples or form defaults.
- **Tone:** clinician-founded, plain, confident, never hyped. Use the product names as they appear in `src/data/site.js` and `src/data/units.js`.

If a request would break one of these rules, don't make that part of the change. Tell the person why, and offer a compliant version.

## Open compliance items

`docs/compliance-review.md` lists content already on the site that does not yet meet these rules. Don't add new content that repeats those patterns. If someone asks you to fix one of the items, fix it and tick it off in that file.
