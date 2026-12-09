// One place for facts that appear on many pages.
// Anything in [SQUARE BRACKETS] is a placeholder that still needs a real value.

export const site = {
  name: 'Vigilant Software',
  url: 'https://vigilantsoftware.io',

  // Launch switch. While false, every page tells search engines not to index it
  // and robots.txt blocks crawling. Set to true only when the site replaces the
  // WordPress site. The build refuses to run with launched: true while any
  // [PLACEHOLDER] is still visible on a page.
  launched: false,

  address: '6301 Gaston Ave, Dallas, TX 75214',
  phone: '[ONE PHONE NUMBER]',
  trademarkOwner: '[VIGILANT LEGAL ENTITY NAME]',
  salesEmail: 'sales@vigilantsoftware.io',
  supportEmail: 'support@vigilantsoftware.io',
  video: 'https://www.youtube.com/watch?v=VhBl3dHT5SY',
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
  trialManager: '/trial/manager/',
  ivRules: '/iv-rules-form/',
  blog: '/blogs/',
  privacy: '/privacy-policy/',
  terms: '/terms-of-service/',
  ivTerms: '/verify-icu-terms/',
  orTerms: '/verify-or-service-terms/',
};

export const nav = [
  { label: 'IV Verify', href: routes.ivVerify },
  { label: 'OR Verify', href: routes.orVerify },
  { label: 'ED / PACU / Med-Surg', href: routes.ed },
  { label: 'By unit', href: '/#units' },
  { label: 'Resources', href: routes.resources },
  { label: 'Support', href: routes.support },
];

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
