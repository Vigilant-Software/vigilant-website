import { site } from '../data/site.js';

// Until launch, tell every crawler to stay out.
export function GET() {
  const body = site.launched
    ? `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap-index.xml\n`
    : 'User-agent: *\nDisallow: /\n';
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
