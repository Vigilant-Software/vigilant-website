// Runs after `astro build`.
//  1. Adds FAQ structured data to every page that has FAQ accordions.
//  2. Checks that every internal link, anchor and image on the built site exists.
//  3. Counts what is still unfinished: [PLACEHOLDERS], forms that are not
//     connected and resource cards with no file. With launched: true in
//     src/data/site.js, any of these stops the build.
// `npm run flags` prints the full unfinished list as Markdown.
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'node-html-parser';
import { site } from '../src/data/site.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');

// Forms that src/scripts/forms.js sends to Zoho: the support form, plus every key in LEAD_FORMS.
const formsJs = readFileSync(join(root, 'src/scripts/forms.js'), 'utf8');
const leadKeys = (formsJs.match(/const LEAD_FORMS = \{([^}]*)\}/)?.[1] ?? '').match(/['"]?([a-z0-9-]+)['"]?\s*:/g) ?? [];
const connectedForms = new Set(leadKeys.map((k) => k.replace(/['":\s]/g, '')));
if (/^\s*support:\s*\{/m.test(formsJs)) connectedForms.add('support');
if (/ZOHO\.leads\.url/.test(readFileSync(join(root, 'src/scripts/email-me.js'), 'utf8'))) connectedForms.add('email-me');
const listOnly = process.argv.includes('--flags');

if (!existsSync(dist)) {
  console.error('No dist folder. Run `npm run build` first.');
  process.exit(1);
}

const walk = (dir) => readdirSync(dir).flatMap((f) => {
  const p = join(dir, f);
  return statSync(p).isDirectory() ? walk(p) : [p];
});
const files = walk(dist).filter((f) => f.endsWith('.html'));
const urlOf = (f) => '/' + relative(dist, f).replace(/\\/g, '/').replace(/index\.html$/, '');
const fileOf = (path) => {
  const p = decodeURI(path);
  return p.endsWith('/') ? join(dist, p, 'index.html') : join(dist, p);
};

const pages = new Map();
for (const f of files) {
  pages.set(f, { url: urlOf(f), html: readFileSync(f, 'utf8') });
}
for (const page of pages.values()) {
  page.dom = parse(page.html);
  page.ids = new Set(page.dom.querySelectorAll('[id]').map((n) => n.getAttribute('id')));
}

const broken = [];
const todo = [];
let faqPages = 0;

for (const [f, page] of pages) {
  const { dom, url } = page;

  // 1. FAQ structured data
  if (!listOnly) {
    const qa = dom.querySelectorAll('details.faq').map((d) => {
      const q = d.querySelector('summary')?.text.replace(/\s+/g, ' ').trim();
      const copy = parse(d.innerHTML);
      copy.querySelectorAll('summary, .flag').forEach((n) => n.remove());
      const a = copy.text.replace(/\s+/g, ' ').trim();
      return { '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } };
    }).filter((x) => x.name && x.acceptedAnswer.text);
    if (qa.length) {
      const json = JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: qa }).replace(/</g, '\\u003c');
      writeFileSync(f, page.html.replace('</head>', `<script type="application/ld+json">${json}</script></head>`));
      faqPages++;
    }
  }

  // 2. Links, anchors and images
  for (const a of dom.querySelectorAll('a[href]')) {
    const href = a.getAttribute('href');
    if (/^(https?:|mailto:|tel:)/.test(href)) continue;
    const [path, frag] = href.split('#');
    const target = path ? fileOf(path) : f;
    if (!existsSync(target)) { broken.push(`${url} links to ${href} (no such page)`); continue; }
    if (frag && pages.has(target) && !pages.get(target).ids.has(frag)) broken.push(`${url} links to ${href} (no such anchor)`);
  }
  for (const img of dom.querySelectorAll('img[src]')) {
    const src = img.getAttribute('src');
    if (src.startsWith('/') && !existsSync(fileOf(src))) broken.push(`${url} uses missing image ${src}`);
  }

  // 3. Unfinished items
  const body = dom.querySelector('body');
  body.querySelectorAll('script, style').forEach((n) => n.remove());
  const marks = [...new Set(body.text.match(/\[[A-Z]{2}[^\]]*\]/g) || [])];
  for (const m of marks) todo.push({ url, kind: 'placeholder', text: m.replace(/\s+/g, ' ') });
  for (const form of dom.querySelectorAll('form[data-form]')) {
    const name = form.getAttribute('data-form');
    if (!connectedForms.has(name)) todo.push({ url, kind: 'form', text: `"${name}" form is not connected` });
  }
  const missing = dom.querySelectorAll('a[data-missing]').length;
  if (missing) todo.push({ url, kind: 'file', text: `${missing} resource card(s) with no file linked` });
}

if (listOnly) {
  const byUrl = new Map();
  for (const t of todo) byUrl.set(t.url, [...(byUrl.get(t.url) || []), t]);
  for (const [url, items] of [...byUrl].sort()) {
    console.log(`\n### ${url}`);
    for (const t of items) console.log(`- ${t.text}`);
  }
  process.exit(0);
}

console.log(`postbuild: ${files.length} pages, FAQ data added to ${faqPages}, ${todo.length} unfinished items on ${new Set(todo.map((t) => t.url)).size} pages`);
if (broken.length) {
  console.error(`\npostbuild: ${broken.length} broken link(s) or image(s):`);
  for (const b of broken) console.error('  ' + b);
  process.exit(1);
}
if (site.launched && todo.length) {
  console.error('\npostbuild: site.launched is true but unfinished items remain. Run `npm run flags` to list them.');
  process.exit(1);
}
