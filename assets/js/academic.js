
'use strict';
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-nav');
if (menuButton && navigation) {
  const setMenuOpen = open => {
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    navigation.classList.toggle('is-open', open);
  };
  menuButton.addEventListener('click', () => setMenuOpen(menuButton.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      setMenuOpen(false); menuButton.focus();
    }
  });
  document.addEventListener('click', event => {
    if (!navigation.contains(event.target) && !menuButton.contains(event.target)) setMenuOpen(false);
  });
  navigation.addEventListener('click', event => {
    if (event.target.closest('a')) setMenuOpen(false);
  });
  window.matchMedia('(max-width: 760px)').addEventListener('change', () => setMenuOpen(false));
  menuButton.hidden = false;
  document.documentElement.classList.add('has-menu');
}
const controls = document.querySelector('.publication-controls');
if (controls) {
  controls.hidden = false;
  const search = document.querySelector('#publication-search');
  const year = document.querySelector('#publication-year');
  const normalize = value => value.normalize('NFKD').replace(/\p{M}/gu, '').replace(/[‘’]/g, "'").toLowerCase();
  const rows = [...document.querySelectorAll('#publication-list .publication')];
  const searchText = new Map(rows.map(row => [row, normalize(row.dataset.search)]));
  const filters = [...document.querySelectorAll('[data-filter]')];
  const status = document.querySelector('#publication-status');
  const clearButton = document.querySelector('#clear-filters');
  let topic = 'all';
  const restore = () => {
    const params = new URLSearchParams(location.search);
    const initial = params.get('topic');
    topic = filters.some(button => button.dataset.filter === initial) ? initial : 'all';
    search.value = params.get('q') || '';
    year.value = [...year.options].some(option => option.value === params.get('year')) ? params.get('year') : 'all';
  };
  const update = (syncUrl = false, announce = false) => {
    const query = normalize(search.value.trim());
    const terms = query.split(/\s+/).filter(Boolean);
    let count = 0;
    rows.forEach(row => {
      const show = (topic === 'all' || row.dataset.topic === topic) && (year.value === 'all' || row.dataset.year === year.value) && terms.every(term => searchText.get(row).includes(term));
      row.hidden = !show; if (show) count++;
    });
    filters.forEach(button => {
      const selected = button.dataset.filter === topic;
      button.classList.toggle('selected', selected); button.setAttribute('aria-pressed', String(selected));
    });
    document.querySelector('#no-results').hidden = count > 0;
    if (clearButton) clearButton.hidden = !query && year.value === 'all' && topic === 'all';
    if (announce && status) status.textContent = count === 1 ? '1 publication matches your filters.' : `${count} publications match your filters.`;
    if (syncUrl) {
      const url = new URL(location.href);
      const values = { topic: topic === 'all' ? '' : topic, year: year.value === 'all' ? '' : year.value, q: search.value.trim() };
      Object.entries(values).forEach(([key, value]) => value ? url.searchParams.set(key, value) : url.searchParams.delete(key));
      history.replaceState(null, '', url);
    }
  };
  filters.forEach(button => button.addEventListener('click', () => {
    topic = button.dataset.filter;
    update(true, true);
  }));
  search.addEventListener('input', () => update(true, true));
  year.addEventListener('change', () => update(true, true));
  document.querySelectorAll('#reset-filters, #clear-filters').forEach(button => button.addEventListener('click', () => {
    topic = 'all'; search.value = ''; year.value = 'all';
    update(true, true); search.focus();
  }));
  window.addEventListener('popstate', () => { restore(); update(false, true); });
  restore();
  update();
}
document.querySelectorAll('.copy-citation').forEach(button => button.addEventListener('click', async () => {
  const status = button.nextElementSibling;
  const citation = document.querySelector('.citation');
  try {
    if (window.ClipboardItem && navigator.clipboard?.write && citation) {
      const html = `<html><body><p>${citation.innerHTML}</p></body></html>`;
      await navigator.clipboard.write([new ClipboardItem({
        'text/html': new Blob([html], { type: 'text/html' }),
        'text/plain': new Blob([button.dataset.citation], { type: 'text/plain' })
      })]);
      status.textContent = 'Formatted citation copied.';
    } else {
      await navigator.clipboard.writeText(button.dataset.citation);
      status.textContent = 'Citation copied as plain text.';
    }
  } catch {
    try {
      await navigator.clipboard.writeText(button.dataset.citation);
      status.textContent = 'Citation copied as plain text.';
    } catch {
      const range = document.createRange(); range.selectNodeContents(citation);
      const selection = window.getSelection(); selection.removeAllRanges(); selection.addRange(range);
      status.textContent = 'Citation selected. Use your device’s copy command.';
    }
  }
}));
const printButton = document.querySelector('.print-page');
if (printButton) { printButton.hidden = false; printButton.addEventListener('click', () => window.print()); }
