# Launch checklist

The new site is not live. `launched` is `false` in `src/data/site.js`, so every
page carries a "do not index" tag and `robots.txt` blocks crawlers.

## To see it on a preview address

1. Cloudflare dashboard → Workers & Pages → Create → Workers → import the GitHub
   repository `Vigilant-Software/vigilant-website`.
2. Build command `npm run build`. The rest comes from `wrangler.jsonc`.
3. Pick `site-build` as the production branch for now, or merge it into `main` first.
4. Do not attach the vigilantsoftware.io domain yet.

The workers.dev address is public to anyone who has the link. Pages on it are
kept out of search results, but they are not password protected. Cloudflare
Access can put a login in front of it.

## Must be done before launch

- [ ] **Forms.** Five forms (demo, contact, support, nurse trial, IV Rules) are not connected. A submit shows "This form is not connected yet."
- [ ] **Legal text.** The five legal pages are empty templates. The text comes over unchanged from WordPress.
- [ ] **Resource files.** 20 cards on Resources and Clinician resources have no PDF or video linked.
- [ ] **Blog.** 40 posts still to move. See `blog-migration.md`.
- [ ] **Placeholders.** Everything listed under "Open items by page" below.
- [x] **Logo.** Header, footer and browser-tab icon use the Vigilant logo (traced to SVG from `vigilant.png` in the brand Drive folder). Swap in the designer's original vector file if one turns up.
- [ ] **Images.** The product photos, customer logos and label images are screen captures of the current site and of the files sent in chat. Replace with the original files for sharpness.
- [ ] **Old file links.** PDFs and images under `/wp-content/uploads/` on the current site stop working unless they are copied to the same paths or redirected.
- [ ] **Redirect decisions.** `public/_redirects` sends these old pages somewhere temporary. Decide for each: rebuild, or make the redirect permanent.
  - `/corewell/`, `/labeling-amc/`, `/labeling-rhs/`, `/labeling-childrens/` (campaign landing pages) go to the home page
  - `/ip/` (critical care video page) goes to the IV Verify page
  - `/codonics/` (comparison page) goes to the OR Verify page
  - `/purchase-order/` goes to Contact
  - `/template-gallery/` goes to Clinician resources
  - `/careers/` goes to About
  - `/our-solutions/pharmacy/`, `/our-solutions/hospital-pharmacies/` go to the home page
- [ ] **Blog category addresses.** New category pages are at `/category/<name>/`. Not checked against the WordPress category addresses.
- [ ] **Analytics and tracking.** None installed.

## To launch

1. Set `launched: true` in `src/data/site.js`. The build stops if anything above is still open.
2. Attach vigilantsoftware.io to the Worker as a custom domain. This needs the
   domain's DNS on Cloudflare. Then turn off the workers.dev address.
3. Submit `https://vigilantsoftware.io/sitemap-index.xml` in Google Search Console.

## Open items by page

Snapshot from `npm run flags` on December 3, 2026. The footer placeholders
(`[ONE PHONE NUMBER]`, `[VIGILANT LEGAL ENTITY NAME]`) are on every page and are
listed once here; both are set in `src/data/site.js`.

### /about-us/
- [NUMBER]
- [PENDING: customer list to support the figure]

### /clinician-resources/
- [FILE NOT LINKED YET]
- 7 resource card(s) with no file linked

### /contact-us/
- "contact" form is not connected

### /how-hospitals-are-reducing-clabsi-rates-with-one-simple-change/
- [AUTHOR NAME]
- [SOURCE NEEDED]
- [CUSTOMER EXAMPLE: the current post names a hospital. Use it only with that hospital’s approval.]

### /iv-rules-form/
- "iv-rules" form is not connected

### /our-solutions/anesthesia-syringe-labels/
- [PHOTO NEEDED: OR Verify at the anesthesia cart, with a printed syringe label]
- [IMAGE NEEDED: an OR Verify syringe label showing the 2D barcode]
- [TO CONFIRM: which EHRs OR Verify labels are scanned into, and what IT needs to do]
- [TO CONFIRM: how OR Verify is purchased]

### /our-solutions/ed-pacu-and-med-surg/
- [PHOTO NEEDED: the printer on a unit, with a labeled syringe]
- [IMAGE NEEDED: a printed syringe label with the copied drug barcode]
- [TO CONFIRM]
- [TO CONFIRM: product name and how it is purchased]

### /our-solutions/intensive-care-units/burn-icu/
- [LABEL IMAGES NEEDED: two or three burn ICU drips, for example a resuscitation fluid and an analgesic, to show beside the Propofol example]
- [VIGILANT TO CONFIRM: how the labels are rated for water and ointment exposure.]

### /our-solutions/intensive-care-units/cardiovascular-icu/
- [LABEL IMAGES NEEDED: two or three CVICU drips, for example a pressor and an inotrope, to replace the Propofol example]

### /our-solutions/intensive-care-units/medical-icu/
- [LABEL IMAGES NEEDED: a vasopressor and an intermittent antibiotic, to show beside the Propofol example]

### /our-solutions/intensive-care-units/neonatal-icu/
- [QUOTE NOT YET APPROVED FOR PUBLIC USE]

### /our-solutions/intensive-care-units/neuro-icu/
- [LABEL IMAGES NEEDED: hypertonic saline and an antiepileptic, to show beside the Propofol example]
- [LABEL IMAGES NEEDED: EVD, ICP monitor or lumbar drain labels, if your neuro customers use them]

### /our-solutions/intensive-care-units/pediatric-icu/
- [LABEL IMAGES NEEDED: two or three PICU drips, to show beside these]

### /our-solutions/intensive-care-units/surgical-icu/
- [LABEL IMAGES NEEDED: two or three SICU drips, for example a pressor and heparin, to show beside the Propofol example]

### /privacy-policy/
- [DATE FROM THE CURRENT SITE]
- [LEGAL TEXT: to be imported unchanged from the current site]

### /resources/
- [FILE NOT LINKED YET]
- 13 resource card(s) with no file linked

### /schedule-a-demo/
- "demo" form is not connected

### /support/
- [CONFIRM: the site shows three different numbers]
- "support" form is not connected

### /terms-of-service/
- [DATE FROM THE CURRENT SITE]
- [LEGAL TEXT: to be imported unchanged from the current site]

### /trial/nurse/
- [TO CONFIRM: what the manager receives]
- "trial-nurse" form is not connected

### /verify-icu-terms/
- [DATE FROM THE CURRENT SITE]
- [LEGAL TEXT: to be imported unchanged from the current site]
- [FOR COUNSEL: this document still uses the old product names, Verify ICU and Verify OR]

### /verify-or-service-terms-and-conditions/
- [DATE FROM THE CURRENT SITE]
- [LEGAL TEXT: to be imported unchanged from the current site]
- [FOR COUNSEL: this document still uses the old product names, Verify ICU and Verify OR]
- [CONFIRM: the current site has two OR service-terms pages. Is this one still needed?]

### /verify-or-service-terms/
- [DATE FROM THE CURRENT SITE]
- [LEGAL TEXT: to be imported unchanged from the current site]
- [FOR COUNSEL: this document still uses the old product names, Verify ICU and Verify OR]
