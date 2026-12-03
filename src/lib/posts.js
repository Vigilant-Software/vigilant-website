// Every Markdown file in src/content/blog is a blog post.
// The file name is the post's web address: my-post.md is served at /my-post/.
const files = import.meta.glob('../content/blog/*.md', { eager: true });

export const posts = Object.entries(files)
  .map(([file, mod]) => ({
    slug: file.split('/').pop().replace(/\.md$/, ''),
    cta: 'iv',
    ...mod.frontmatter,
    date: new Date(mod.frontmatter.date),
    Content: mod.Content,
  }))
  .sort((a, b) => b.date - a.date);

export const categories = [...new Set(posts.map((p) => p.category).filter(Boolean))].sort();

export const catSlug = (c) => c.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const fmtDate = (d) =>
  d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
