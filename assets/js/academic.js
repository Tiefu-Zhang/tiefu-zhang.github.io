
'use strict';
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-nav');
menuButton?.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  navigation.classList.toggle('is-open', open);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuButton?.getAttribute('aria-expanded') === 'true') {
    menuButton.click(); menuButton.focus();
  }
});
const controls = document.querySelector('.publication-controls');
if (controls) {
  controls.hidden = false;
  const search = document.querySelector('#publication-search');
  const year = document.querySelector('#publication-year');
  const rows = [...document.querySelectorAll('#publication-list .publication')];
  const filters = [...document.querySelectorAll('[data-filter]')];
  const initial = new URLSearchParams(location.search).get('topic');
  let topic = filters.some(button => button.dataset.filter === initial) ? initial : 'all';
  const update = () => {
    const query = search.value.trim().toLocaleLowerCase();
    const terms = query.split(/\s+/).filter(Boolean);
    let count = 0;
    rows.forEach(row => {
      const show = (topic === 'all' || row.dataset.topic === topic) && (year.value === 'all' || row.dataset.year === year.value) && terms.every(term => row.dataset.search.includes(term));
      row.hidden = !show; if (show) count++;
    });
    filters.forEach(button => {
      const selected = button.dataset.filter === topic;
      button.classList.toggle('selected', selected); button.setAttribute('aria-pressed', String(selected));
    });
    document.querySelector('#publication-count').textContent = `${count} of ${rows.length} selected publications`;
    document.querySelector('#no-results').hidden = count > 0;
  };
  filters.forEach(button => button.addEventListener('click', () => {
    topic = button.dataset.filter;
    const url = new URL(location.href);
    topic === 'all' ? url.searchParams.delete('topic') : url.searchParams.set('topic', topic);
    history.replaceState(null, '', url); update();
  }));
  search.addEventListener('input', update); year.addEventListener('change', update);
  document.querySelector('#reset-filters').addEventListener('click', () => {
    topic = 'all'; search.value = ''; year.value = 'all';
    const url = new URL(location.href); url.searchParams.delete('topic'); history.replaceState(null, '', url);
    update(); search.focus();
  });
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
