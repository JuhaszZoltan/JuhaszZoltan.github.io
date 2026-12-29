// A blog bejegyzései: src/content/blog/*.md. A draft: true jelölésűek csak SHOW_DRAFTS=1 mellett látszanak.
const files = Object.values(import.meta.glob('../content/blog/*.md', { eager: true }));

export const posts = files
  .map(({ file, frontmatter, Content }) => ({
    ...frontmatter, Content,
    slug: file.split(/[\\/]/).at(-1).replace(/\.md$/, ''),
    date: String(new Date(frontmatter.date).toISOString()).slice(0, 10),
  }))
  .filter((post) => !post.draft || process.env.SHOW_DRAFTS === '1')
  .sort((a, b) => b.date.localeCompare(a.date));
