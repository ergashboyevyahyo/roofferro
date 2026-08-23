import { el } from '../lib/dom.js';

const STAT_ICONS = {
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 11.5 12 4l9 7.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M5.5 10v9a1 1 0 0 0 1 1H9a1 1 0 0 0 1-1v-4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v4a1 1 0 0 0 1 1h2.5a1 1 0 0 0 1-1v-9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="8" r="3.5"/><path d="M4.5 20c1.2-3.8 4.2-6 7.5-6s6.3 2.2 7.5 6" stroke-linecap="round"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3.5 14.6 9l6 .9-4.3 4.2 1 6-5.3-2.8-5.3 2.8 1-6-4.3-4.2 6-.9L12 3.5Z" stroke-linejoin="round"/></svg>',
  award: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="9" r="5.5"/><path d="M8.5 13.5 7 20.5l5-2.3 5 2.3-1.5-7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};

const SERVICE_ICONS = {
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 11.5 12 4l9 7.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M5.5 10v9a1 1 0 0 0 1 1H9a1 1 0 0 0 1-1v-4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v4a1 1 0 0 0 1 1h2.5a1 1 0 0 0 1-1v-9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  building: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="5" y="3.5" width="14" height="17" rx="0.5"/><path d="M9 8h1M14 8h1M9 12h1M14 12h1M9 16h1M14 16h1" stroke-linecap="round"/></svg>',
  storm: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6.5 15.5a4 4 0 0 1 .5-8 5.5 5.5 0 0 1 10.6-1A4.5 4.5 0 0 1 17 15.5H6.5Z" stroke-linejoin="round"/><path d="M13 15.5 10.5 20M9.5 15.5 7 20" stroke-linecap="round"/></svg>',
  gutter: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 8h16M4 8v2.5a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" stroke-linecap="round" stroke-linejoin="round"/><path d="M9 12.5v6M15 12.5v3.5" stroke-linecap="round"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="10.5" cy="10.5" r="6"/><path d="m19 19-4.3-4.3" stroke-linecap="round"/></svg>',
};

const CHECK_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12.5 9.5 17 19 7" stroke-linecap="round" stroke-linejoin="round"/></svg>';

export function renderServices(cfg) {
  document.getElementById('services-eyebrow').textContent = cfg.services.eyebrow;
  document.getElementById('services-title').textContent = cfg.services.title;
  document.getElementById('services-subtitle').textContent = cfg.services.subtitle;

  if (cfg.services.trustPoints && cfg.services.trustPoints.length) {
    const list = el('ul', { class: 'services-trust-list' });
    cfg.services.trustPoints.forEach((point) => {
      const li = el('li');
      li.appendChild(el('span', { class: 'services-trust-check', html: CHECK_ICON }));
      li.appendChild(el('span', { text: point }));
      list.appendChild(li);
    });
    document.querySelector('.services-intro').appendChild(list);
  }

  const accordion = document.getElementById('services-accordion');
  cfg.services.items.forEach((item, i) => {
    const isOpen = i === 0;
    const bodyId = `service-panel-${i}`;
    const row = el('div', { class: `accordion-item${isOpen ? ' open' : ''}` });

    const head = el('button', {
      class: 'accordion-head',
      attrs: { type: 'button', 'aria-expanded': String(isOpen), 'aria-controls': bodyId },
    });
    const titleWrap = el('span', { class: 'accordion-title-wrap' });
    titleWrap.appendChild(el('span', { class: 'accordion-icon', html: SERVICE_ICONS[item.icon] || SERVICE_ICONS.home }));
    titleWrap.appendChild(el('span', { class: 'accordion-title', text: item.title }));
    head.appendChild(titleWrap);
    head.appendChild(el('span', { class: 'accordion-arrow', html: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17 17 7M9 7h8v8" stroke-linecap="round" stroke-linejoin="round"/></svg>' }));

    const body = el('div', { class: 'accordion-body', attrs: { id: bodyId } });
    const inner = el('div', { class: 'accordion-body-inner' });
    inner.appendChild(el('p', { class: 'accordion-desc', text: item.description }));
    body.appendChild(inner);

    row.appendChild(head);
    row.appendChild(body);
    accordion.appendChild(row);

    head.addEventListener('click', () => {
      const wasOpen = row.classList.contains('open');
      accordion.querySelectorAll('.accordion-item').forEach((n) => n.classList.remove('open'));
      accordion.querySelectorAll('.accordion-head').forEach((b) => b.setAttribute('aria-expanded', 'false'));
      if (!wasOpen) {
        row.classList.add('open');
        head.setAttribute('aria-expanded', 'true');
      }
    });
  });

  const stats = document.getElementById('stats-grid');
  cfg.stats.forEach((stat) => {
    const card = el('div', { class: 'stat-card' });
    card.appendChild(el('div', { class: 'stat-icon', html: STAT_ICONS[stat.icon] || STAT_ICONS.star }));
    card.appendChild(el('div', { class: 'stat-value', text: stat.value }));
    card.appendChild(el('div', { class: 'stat-label', text: stat.label }));
    stats.appendChild(card);
  });
}
