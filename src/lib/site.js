// Világos és sötét mód, tartalom gomb, kódmásolás, rövid út, keresés.
const root = document.documentElement;
const $ = (selector, from = document) => from.querySelector(selector);
const save = (key, value) => { try { localStorage.setItem(key, value); } catch { /* privát mód */ } };

let engine, openDialog;

export function addCopyButtons(part) {
  for (const block of part.querySelectorAll('.text .code')) {
    const button = Object.assign(document.createElement('button'), { type: 'button', className: 'copy', textContent: 'Másolás' });
    button.setAttribute('aria-label', 'Kód másolása');
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText($('code', block).textContent);
        button.textContent = 'Kimásolva';
      } catch {
        button.textContent = 'Nem sikerült';
      }
      setTimeout(() => { button.textContent = 'Másolás'; }, 2000);
    });
    block.prepend(button);
  }
}

/** Egy oldal elemeinek bekötése. */
export function init() {
  const themeButton = $('[data-theme-button]');
  const showTheme = () => { themeButton.ariaLabel = themeButton.title = root.dataset.theme === 'dark' ? 'Világos mód' : 'Sötét mód'; };
  themeButton.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    save('theme', root.dataset.theme);
    showTheme();
  });
  showTheme();

  const navButton = $('[data-nav-button]');
  if (navButton) {
    const narrow = matchMedia('(max-width: 860px)');
    const isOpen = () => (narrow.matches ? root.classList.contains('nav-open') : !root.classList.contains('nav-closed'));
    const showNav = () => navButton.setAttribute('aria-expanded', String(isOpen()));
    navButton.addEventListener('click', () => {
      if (narrow.matches) root.classList.toggle('nav-open');
      else save('nav', root.classList.toggle('nav-closed') ? 'closed' : 'open');
      showNav();
      if (narrow.matches && isOpen()) $('.side').scrollIntoView();
    });
    narrow.addEventListener('change', showNav);
    showNav();
  }

  addCopyButtons(document);

  const routeButton = $('[data-route-button]');
  routeButton?.addEventListener('click', () => {
    const short = $('.contents').classList.toggle('short');
    routeButton.setAttribute('aria-pressed', String(short));
  });

  const dialog = $('.search');
  const input = $('input', dialog);
  const filter = $('select', dialog);
  const status = $('.status', dialog);
  const list = $('ul', dialog);
  let run = 0;

  async function loadEngine() {
    if (engine) return;
    engine = await import(/* @vite-ignore */ dialog.dataset.engine);
    await engine.options({ baseUrl: '/', excerptLength: 22 });
    await engine.init();
  }

  async function search() {
    const mine = ++run;
    const term = input.value.trim();
    list.replaceChildren();
    if (!term) { status.textContent = 'Írj be egy szót, például: lista, foreach, Rigidbody.'; return; }
    try {
      await loadEngine();
      const found = await engine.search(term, filter.value ? { filters: { note: filter.value } } : {});
      const pages = await Promise.all(found.results.slice(0, 20).map((r) => r.data()));
      if (mine !== run) return;
      status.textContent = found.results.length ? `${found.results.length} oldal${found.results.length > 20 ? ', az első 20:' : ''}` : 'Nincs találat. Próbáld rövidebb szóval.';
      list.replaceChildren(...pages.map((page) => {
        const item = document.createElement('li');
        const link = Object.assign(document.createElement('a'), { href: page.url });
        const title = document.createElement('b');
        title.textContent = page.meta.title;
        const where = document.createElement('small');
        where.textContent = ` ${page.meta.note ?? ''}`;
        const excerpt = document.createElement('p');
        excerpt.innerHTML = page.excerpt; // a Pagefind escape-eli, csak <mark> van benne
        link.append(title, where, excerpt);
        item.append(link);
        return item;
      }));
    } catch (error) {
      console.error(error);
      status.textContent = 'A keresés most nem érhető el. Töltsd újra az oldalt.';
    }
  }

  function openSearch() {
    dialog.showModal();
    input.select();
    search();
  }
  let timer;
  $('[data-search-button]').addEventListener('click', openSearch);
  input.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(search, 150); });
  filter.addEventListener('change', search);
  $('form', dialog).addEventListener('submit', (event) => { event.preventDefault(); $('a', list)?.click(); });
  $('[data-close]', dialog).addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
  openDialog = openSearch;
}

document.addEventListener('keydown', (event) => {
  if (event.key !== '/' || $('dialog[open]') || event.ctrlKey || event.altKey || event.metaKey) return;
  if (event.target.closest('input, textarea, select')) return;
  event.preventDefault();
  openDialog?.();
});
