import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Pages that exist only as form confirmations stay out of the sitemap.
const hidden = /(thank-you|iv-rules-success|schedule-demo-confirmed|\/404)/;

export default defineConfig({
  site: 'https://vigilantsoftware.io',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [sitemap({ filter: (page) => !hidden.test(page) })],
});
