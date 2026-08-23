import { el } from '../lib/dom.js';
import { trackEvent } from '../lib/analytics.js';

export function renderFooter(cfg) {
  const roofMark = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 14 12 5l9 9" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 12v7h12v-7" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  const brand = document.getElementById('footer-brand');
  brand.innerHTML = `<span class="nav-brand-mark">${roofMark}</span><span>${cfg.site.name}</span>`;

  const brandCol = document.getElementById('footer-brand-col');
  brandCol.appendChild(el('p', { class: 'footer-desc', text: cfg.footer.description }));

  const spec = el('div', { class: 'footer-spec' });
  spec.appendChild(el('span', { text: cfg.footer.address }));
  spec.appendChild(el('span', { class: 'footer-spec-dot', text: '·' }));
  spec.appendChild(el('span', { text: cfg.footer.license }));
  brandCol.appendChild(spec);

  const cta = el('a', {
    class: 'btn btn-orange',
    text: cfg.footer.cta.label,
    attrs: { href: cfg.footer.cta.href },
  });
  cta.addEventListener('click', () => trackEvent('cta_click', { location: 'footer', label: cfg.footer.cta.label }));
  brandCol.appendChild(cta);

  const columns = document.getElementById('footer-columns');

  const hoursCol = el('div', { class: 'footer-col' });
  hoursCol.appendChild(el('div', { class: 'footer-col-title', text: cfg.footer.hoursTitle }));
  cfg.footer.hours.forEach((line) => hoursCol.appendChild(el('p', { text: line })));
  if (cfg.footer.hoursNote) {
    hoursCol.appendChild(el('div', { class: 'footer-badge', text: cfg.footer.hoursNote }));
  }
  columns.appendChild(hoursCol);

  cfg.footer.linkColumns.forEach((col) => {
    const c = el('div', { class: 'footer-col' });
    c.appendChild(el('div', { class: 'footer-col-title', text: col.title }));
    const ul = el('ul');
    col.links.forEach((link) => {
      const li = el('li');
      const a = el('a', { text: link.label, attrs: { href: link.href } });
      if (link.href.startsWith('tel:') || link.href.startsWith('mailto:')) {
        a.addEventListener('click', () => trackEvent('contact_click', {
          type: link.href.startsWith('tel:') ? 'phone' : 'email',
          location: 'footer',
        }));
      }
      li.appendChild(a);
      ul.appendChild(li);
    });
    c.appendChild(ul);
    columns.appendChild(c);
  });

  document.getElementById('footer-legal').textContent = cfg.footer.legal;

  const bottomLinks = document.getElementById('footer-bottom-links');
  cfg.footer.bottomLinks.forEach((link) => {
    bottomLinks.appendChild(el('a', { text: link.label, attrs: { href: link.href } }));
  });
}
