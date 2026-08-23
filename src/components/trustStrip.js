import { el } from '../lib/dom.js';

export function renderTrustStrip(cfg) {
  const track = document.getElementById('trust-strip');
  const items = [...cfg.trustStrip, ...cfg.trustStrip, ...cfg.trustStrip, ...cfg.trustStrip];
  items.forEach((text) => {
    const item = el('span', { class: 'trust-item' });
    item.appendChild(el('span', { class: 'trust-dot', text: '●' }));
    item.appendChild(el('span', { text }));
    track.appendChild(item);
  });
}
