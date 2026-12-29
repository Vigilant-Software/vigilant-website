// One place for facts that appear on many pages.
// Anything in [SQUARE BRACKETS] is a placeholder that still needs a real value.

export const site = {
  name: 'Vigilant Software',
  url: 'https://vigilantsoftware.io',

  // Launch switch. While false, every page tells search engines not to index it
  // and robots.txt blocks crawling. Set to true only when the site replaces the
  // WordPress site. The build refuses to run with launched: true while any
  // [PLACEHOLDER] is still visible on a page.
  launched: true,

  // Google Analytics 4 measurement ID (starts with "G-"). Leave empty to turn
  // analytics off. It only loads on the live domain, never on preview addresses.
  googleAnalyticsId: 'G-HZNW12FWGJ',

  address: '6301 Gaston Ave, Dallas, TX 75214',
  phone: '214-843-0805',
  trademarkOwner: 'Vigilant Labels, Inc.',
  salesEmail: 'sales@vigilantsoftware.io',
  supportEmail: 'support@vigilantsoftware.io',
  video: '/videos/scan-and-print.mp4',
  social: [
    'https://www.linkedin.com/company/vigilantsoftware/',
    'https://www.facebook.com/VigilantVerify214/',
    'https://www.instagram.com/vigilant.software/',
    'https://twitter.com/Vigilant_io',
  ],
};

// Every URL on the site. These match the old WordPress URLs wherever a page carried over.
export const routes = {
  home: '/',
  ivVerify: '/our-solutions/intensive-care-units/',
  orVerify: '/our-solutions/anesthesia-syringe-labels/',
  ed: '/our-solutions/ed-pacu-and-med-surg/',
  about: '/about-us/',
  resources: '/resources/',
  clinicianResources: '/clinician-resources/',
  support: '/support/',
  contact: '/contact-us/',
  demo: '/schedule-a-demo/',
  labelMaker: '/label-maker/',
  trial: '/trial/',
  trialNurse: '/trial/nurse/',
  ivRules: '/iv-rules-form/',
  blog: '/blogs/',
  privacy: '/privacy-policy/',
  terms: '/terms-of-service/',
  ivTerms: '/verify-icu-terms/',
  orTerms: '/verify-or-service-terms/',
};

// The main menu. Solutions opens a wide panel with one column per product.
// Resources and Support open short dropdowns.
export const menu = {
  solutions: [
    {
      title: 'IV Verify',
      links: [{ label: 'Overview', href: routes.ivVerify, note: 'IV line labels for ICU drips, with tubing change dates' }],
      sections: [
        { label: 'By unit', units: true, links: [] },
      ],
    },
    {
      title: 'OR Verify',
      links: [{ label: 'Overview', href: routes.orVerify, note: 'Syringe labels for anesthesia, with a barcode for the EHR' }],
      sections: [
        { label: 'By facility type', links: [
          { label: 'Ambulatory surgery center (ASC)', href: routes.orVerify },
          { label: 'Critical access hospital', href: routes.orVerify },
          { label: 'Academic medical center', href: routes.orVerify },
          { label: 'Acute care hospital', href: routes.orVerify },
        ] },
      ],
    },
    {
      title: 'ED and PACU',
      links: [
        { label: 'Emergency department', href: routes.ed },
        { label: 'PACU', href: routes.ed },
      ],
    },
  ],
  getStarted: [
    { label: 'Start a free 30-day trial', href: routes.trial },
    { label: 'Schedule a demo', href: routes.demo },
  ],
  resources: [
    { label: 'Product information', href: routes.resources, note: 'Brochures, specs and videos' },
    { label: 'Clinician resources', href: routes.clinicianResources, note: 'Training decks, quick guides, cleaning steps' },
    { label: 'Blog', href: routes.blog },
  ],
  support: [
    { label: 'Technical support', href: routes.support },
    { label: 'IV Rules form', href: routes.ivRules, note: "Send your unit's IV rules for setup" },
    { label: 'Contact sales', href: routes.contact },
  ],
  customization: [
    { label: 'Customize IV labels', href: routes.labelMaker, note: 'Build a sample IV Verify label' },
  ],
};

export const footerLinks = [
  { label: 'About', href: routes.about },
  { label: 'Blog', href: routes.blog },
  { label: 'Clinician resources', href: routes.clinicianResources },
  { label: 'Support', href: routes.support },
  { label: 'Contact', href: routes.contact },
  { label: 'Free trial', href: routes.trial },
  { label: 'Privacy', href: routes.privacy },
  { label: 'Terms', href: routes.terms },
];

export const legalDocs = [
  { label: 'Privacy policy', href: routes.privacy },
  { label: 'Terms of service', href: routes.terms },
  { label: 'IV Verify service terms', href: routes.ivTerms },
  { label: 'OR Verify service terms', href: routes.orTerms },
];

export { units, unitHref } from './units.js';
