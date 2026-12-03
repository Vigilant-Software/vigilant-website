// The unit pages. `name` is the full name used in links. `label` is the short
// name used inside sentences ("Try it in your NICU free for 30 days").
// To add a unit: add a line here, then add its page under
// src/pages/our-solutions/intensive-care-units/<slug>/index.astro.
export const units = [
  {"slug": "medical-icu", "name": "Medical ICU", "label": "MICU", "trialText": "We set the printer up with your unit's drips, labels and rules. Your nurses use it for a month, then you decide.", "demoText": "The printer arrives with your unit's drip list and rules loaded and needs no network connection. IV Verify is available through Baxter."},
  {"slug": "cardiovascular-icu", "name": "Cardiovascular ICU", "label": "CVICU", "trialText": "We set the printer up with your unit's drips, labels and rules. Your nurses use it for a month, then you decide.", "demoText": "The printer arrives with your unit's drip list and rules loaded and needs no network connection. IV Verify is available through Baxter."},
  {"slug": "surgical-icu", "name": "Surgical ICU", "label": "SICU", "trialText": "We set the printer up with your unit's drips, labels and rules. Your nurses use it for a month, then you decide.", "demoText": "The printer arrives with your unit's drip list and rules loaded and needs no network connection. IV Verify is available through Baxter."},
  {"slug": "neuro-icu", "name": "Neuro ICU", "label": "Neuro ICU", "trialText": "We set the printer up with your unit's drips, labels and rules. Your nurses use it for a month, then you decide.", "demoText": "The printer arrives with your unit's drip list and rules loaded and needs no network connection. IV Verify is available through Baxter."},
  {"slug": "neonatal-icu", "name": "Neonatal ICU", "label": "NICU", "trialText": "We set the printer up with your unit's labels and rules. Your nurses use it for a month, then you decide.", "demoText": "The printer arrives with your unit's label list loaded and needs no network connection. IV Verify is available through Baxter."},
  {"slug": "pediatric-icu", "name": "Pediatric ICU", "label": "PICU", "trialText": "We set the printer up with your unit's drips, labels and rules. Your nurses use it for a month, then you decide.", "demoText": "The printer arrives with your unit's label list and rules loaded and needs no network connection. IV Verify is available through Baxter."},
  {"slug": "burn-icu", "name": "Burn ICU", "label": "burn ICU", "trialText": "We set the printer up with your unit's drips, labels and rules. Your nurses use it for a month, then you decide.", "demoText": "The printer arrives with your unit's drip list and rules loaded and needs no network connection. IV Verify is available through Baxter."},
];

export const unitHref = (slug) => `/our-solutions/intensive-care-units/${slug}/`;
