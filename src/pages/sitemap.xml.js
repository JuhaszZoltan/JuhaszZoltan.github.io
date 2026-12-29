import { posts } from '../lib/blog.js';
import { notes } from '../lib/notes.mjs';
import { isOpen } from '../lib/unfinished.mjs';

export async function GET({ site }) {
  const practice = isOpen('practice') ? (await (await import('../lib/practice.mjs')).loadPractice()).flatMap((s) => [s.url, ...s.exercises.map((e) => e.url)]) : [];
  const tasks = isOpen('tasks') ? (await import('../lib/tasks.mjs')).loadTasks().filter((t) => !t.fromNote).flatMap((t) => t.tasks.map((x) => x.url)) : [];
  const urls = ['/', ...['about', 'cv', 'credits', 'faq', 'blog', 'paths', 'practice', 'quiz', 'tasks'].filter(isOpen).map((page) => `/${page}/`), '/updates/', ...practice, ...tasks, ...posts.map((p) => `/blog/${p.slug}/`), ...notes.flatMap((n) => [n.url, ...(n.project ? [n.project.gddUrl] : []), ...n.pages.map((p) => p.url)])];
  const body = urls.map((url) => `<url><loc>${new URL(url, site)}</loc></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`, { headers: { 'Content-Type': 'application/xml' } });
}
