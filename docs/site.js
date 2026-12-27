'use strict';
const en = document.documentElement.lang === 'en';
const byId = id => document.getElementById(id);
const copy = byId('copy');
const notice = byId('notice');
const tabs = document.querySelectorAll('[data-pane]');
let active = 'cmd';
tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    active = tab.dataset.pane;
    tabs.forEach(btn => {
      const selected = btn.dataset.pane === active;
      btn.classList.toggle('active', selected);
      btn.setAttribute('aria-pressed', String(selected));
      byId(btn.dataset.pane).hidden = !selected;
    });
    copy.textContent = active === 'cmd' ? (en ? 'Copy commands' : '复制命令') : (en ? 'Copy prompt' : '复制给 AI');
    notice.textContent = '';
  });
});
copy.addEventListener('click', async () => {
  const text = byId(active).querySelector('pre');
  try {
    await navigator.clipboard.writeText(text.textContent);
    notice.textContent = en ? 'Copied' : '已复制';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(text);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    notice.textContent = en ? 'Selected. Copy with your device.' : '已选中，请使用系统复制';
  }
});

// Retain the reader's current section.
const saveSection = () => {
  const sections = [...document.querySelectorAll('main section[id]')];
  const current = sections.filter(s => s.getBoundingClientRect().top <= innerHeight * .3).pop();
  const suffix = current ? '#' + current.id : '';
  document.querySelectorAll('a[hreflang],footer .bar > a:last-child').forEach(a => a.hash = suffix);
};
document.querySelectorAll('a[hreflang],footer .bar > a:last-child').forEach(a => a.addEventListener('click', saveSection));
