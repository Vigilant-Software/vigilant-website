import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Pages that exist only as form confirmations stay out of the sitemap.
// Built files in /_astro/ are cached by browsers for a year, but Astro can
// keep the same script file name after the code changes, so returning
// visitors kept running old scripts. Each build puts its files in a fresh
// folder, so every deploy is picked up.
const BUILD_ID = Date.now().toString(36);

const hidden = /(thank-you|iv-rules-success|schedule-demo-confirmed|\/404)/;

export default defineConfig({
  site: 'https://vigilantsoftware.io',
  trailingSlash: 'always',
  build: { format: 'directory', assets: `_astro/${BUILD_ID}` },
  integrations: [sitemap({ filter: (page) => !hidden.test(page) })],
});
