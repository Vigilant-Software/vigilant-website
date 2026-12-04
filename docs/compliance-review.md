# Compliance review of the new site (December 3, 2026)

Reviewed against Vigilant's marketing claims rules (see `CLAUDE.md`). The site is not launched, but the workers.dev preview is public to anyone with the link, so everything below can be seen by outside readers today.

Each item needs one of three outcomes: **rewrite**, **remove**, or **keep**, and keep requires the claims owner's sign-off or documented permission.

## 1. Clinical outcome claims: remove or rewrite (highest risk)

- [ ] **Home, results band:** "Zero / CLABSIs after implementation / Down from one in the period before. Indiana University Health & Mayo Clinic". Also in the home FAQ ("CLABSIs fell from one to zero").
- [ ] **Burn ICU:** the quote "We haven't had a CLABSI in over 450 days."; the line "Infection is the biggest threat to a burn patient…"; "supports your CLABSI bundle"; and the FAQ "How does IV Verify support a CLABSI prevention bundle?"
- [ ] **Blog post** `how-hospitals-are-reducing-clabsi-rates-with-one-simple-change`: the whole post is framed around reducing CLABSI. It includes "raises CLABSI risk", "less risk", and an unsourced $25,000–$55,000 cost per case. The "CLABSI prevention" blog category and the blog tagline "infection prevention" go with it.

## 2. Numbers outside the four approved metrics

- [ ] ">95%" / "more than 95%" / "75% → >95%" IV labeling compliance (home, burn ICU, blog). The approved wording is "95% labeling compliance". "More than" exceeds the approved ceiling.
- [ ] "1–2 min saved on every IV tubing setup" (home, NICU). Not approved; the approved time metric is "172 minutes saved per clinician per week".
- [ ] "More than $400,000 in drug charges … in year one" and "a 300% return on investment" (home, OR Verify). Not approved; the approved metric is "$250K medication-charge uplift per hospital".
- [ ] "2% → 70%" IV line labeling compliance at Wellstar (home, about).
- [ ] "100% of nurses reported improved workflow and ease of use" (NICU, AVA 2025 poster). This is not the approved wording ("100% clinician satisfaction").
- [ ] About page: "[NUMBER] health systems use Vigilant today". This needs the claims owner and a customer list.

## 3. Customer names, logos and quotes: documented permission required

- [ ] Logo strip on the home page: 17 health-system logos (Mayo, Advocate, MUSC, AdventHealth, IU Health, Providence, Sutter, HCA, ScionHealth, CHRISTUS, Corewell, Wellstar, Avera, Memorial Hermann, UHS, Kaiser Permanente, SCA Health).
- [ ] Text strip on the home page: Houston Methodist, Cedars-Sinai, Northwestern Medicine, Banner Health, MultiCare, Henry Ford Health. It names different systems from the logo strip, so confirm which one is meant to show.
- [ ] Named quotes: Scott Cody, Wellstar (home, about); Nicholas Strait, Corewell Health Gerber (PICU); the unnamed quotes on Burn ICU, NICU and OR Verify.
- [ ] Named results and case studies: Indiana University Health, Mayo Clinic, Northwestern Medicine Delnor, Wellstar, CHI St. Joseph (Dr. Julie Boytim case study), and "a large academic medical center in Dallas".
- Note: a published poster or article is not the same as permission to use a name or logo in marketing.

## 4. Safety and guarantee framing: rewrite to workflow language

- [ ] About: "Safer medication labeling", "saw manual labeling put patients at risk", "Patient safety first / Every decision starts with whether it makes care safer", "deliver safer … care".
- [ ] Home and about: "the right label, every time" reads as a guarantee.
- [ ] ED/PACU/Med-Surg: "Legible every time".

## 5. Needs counsel or partner review

- [ ] "Hospitals use IV Verify to support their own labeling policies and the guidance on labeling from The Joint Commission and ISMP" (home and NICU FAQ). This could be read as implying alignment with, or endorsement by, accrediting bodies. Counsel should approve the exact wording.
- [ ] Every Baxter mention ("Available through Baxter", "distributed by Baxter", "purchase through Baxter", footer). **Requires Baxter marketing review + Vigilant brand review.**
- [ ] Free 30-day trial ("at no cost", "keep it and purchase through Baxter, or send it back"). Counsel should confirm the trial terms work as a bona fide product evaluation.
- [ ] Footer: "IV VERIFY is a trademark of [VIGILANT LEGAL ENTITY NAME]". Counsel should confirm which entity owns the mark. Do not confuse Vigilant Labels, Inc. with the unrelated Vigilant Labs Inc.

## 6. Already tracked by the repo (launch blockers)

Five forms are not connected. Legal pages are empty. Resource files are missing. The phone number placeholder is still on every page. Run `npm run flags` for the full list (113 items as of December 3, 2026).
