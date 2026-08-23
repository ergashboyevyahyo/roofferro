import { el } from '../lib/dom.js';
import { trackEvent } from '../lib/analytics.js';

export function renderWork(cfg) {
  document.getElementById('work-title').textContent = cfg.work.title;
  const seeAll = document.getElementById('work-see-all');
  seeAll.textContent = cfg.work.seeAll.label;
  seeAll.href = cfg.work.seeAll.href;
  seeAll.addEventListener('click', () => trackEvent('cta_click', { location: 'work', label: cfg.work.seeAll.label }));

  const mosaic = document.getElementById('work-mosaic');
  const [first, second, ...rest] = cfg.images.gallery;

  const makeItem = (item, i, extraClass = '') => {
    const el2 = el('div', { class: `work-item ${extraClass}` });
    el2.appendChild(el('img', { attrs: { src: item.src, alt: item.caption || `Roofing project ${i + 1}`, loading: 'lazy' } }));
    if (item.caption) {
      const cap = el('div', { class: 'work-caption' });
      cap.appendChild(el('div', { class: 'work-caption-title', text: item.caption }));
      if (item.meta) cap.appendChild(el('div', { class: 'work-caption-meta', text: item.meta }));
      el2.appendChild(cap);
    }
    return el2;
  };

  mosaic.appendChild(makeItem(first, 0, 'work-item-tall'));

  const right = el('div', { class: 'work-right' });
  right.appendChild(makeItem(second, 1, 'work-item-wide'));

  const bottomRow = el('div', { class: 'work-row' });
  rest.forEach((item, i) => bottomRow.appendChild(makeItem(item, i + 2)));
  right.appendChild(bottomRow);

  mosaic.appendChild(right);
}
