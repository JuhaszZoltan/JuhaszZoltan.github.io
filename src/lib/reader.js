// Folyamatos olvasás: a lap alja előtt betölti alá a következő részt. A cím, a webcím és az oldalsáv azt a részt
// követi, amelyik épp a képernyőn van. Ha a betöltés nem sikerül, a lapozólink ugyanúgy működik.
import { addCopyButtons } from './site.js';

const PRELOAD = 900; // ennyi képponttal a lap alja előtt indul a betöltés

export function startReading() {
  const main = document.querySelector('.reading main');
  const side = document.querySelector('.side');
  const first = main.querySelector('.leaf');
  const pages = new Map([[first, { url: location.pathname, title: document.title, side: side.innerHTML }]]);
  let current = first;

  const topOf = (part) => part.querySelector('.article').getBoundingClientRect().top + scrollY;

  // Újratöltéskor és visszalépéskor ugyanott folytatódik az olvasás, ahol abbamaradt.
  history.scrollRestoration = 'manual';
  const offset = history.state?.offset;
  if (offset) scrollTo({ top: topOf(first) + offset, behavior: 'instant' });
  const remember = (url) => {
    try { history.replaceState({ offset: Math.max(0, Math.round(scrollY - topOf(current))) }, '', url); } catch { /* a böngésző korlátozza a gyakori cserét */ }
  };
  let timer;
  addEventListener('scroll', () => {
    clearTimeout(timer);
    timer = setTimeout(() => remember(pages.get(current).url), 250);
  }, { passive: true });

  function show(part) {
    if (part === current) return;
    current = part;
    const page = pages.get(part);
    remember(page.url);
    document.title = page.title;
    side.innerHTML = page.side;
  }

  const visible = new IntersectionObserver((entries) => {
    for (const { isIntersecting, target } of entries) if (isIntersecting) show(target);
  }, { rootMargin: '-35% 0px -65% 0px' });
  visible.observe(first);

  const nearEnd = new IntersectionObserver(async ([{ isIntersecting, target }]) => {
    if (!isIntersecting) return;
    nearEnd.unobserve(target);
    const url = target.querySelector('.next')?.getAttribute('href');
    if (!url) return;
    try {
      const response = await fetch(url);
      if (!response.ok) return;
      const next = new DOMParser().parseFromString(await response.text(), 'text/html');
      const part = document.adoptNode(next.querySelector('.leaf'));
      pages.set(part, { url, title: next.title, side: next.querySelector('.side').innerHTML });
      addCopyButtons(part);
      main.append(part);
      visible.observe(part);
      nearEnd.observe(part.querySelector('.pager'));
    } catch { /* marad a lapozólink */ }
  }, { rootMargin: `0px 0px ${PRELOAD}px` });
  if (!navigator.connection?.saveData) nearEnd.observe(first.querySelector('.pager'));
}
