import { el } from '../lib/dom.js';
import { trackEvent } from '../lib/analytics.js';

export function renderContact(cfg) {
  document.getElementById('contact-eyebrow').textContent = cfg.contact.eyebrow;
  document.getElementById('contact-title').textContent = cfg.contact.title;
  document.getElementById('contact-subtitle').textContent = cfg.contact.subtitle;

  const info = document.getElementById('contact-info');
  const rows = [
    ['Phone', cfg.contact.phone, `tel:${cfg.contact.phone.replace(/[^\d+]/g, '')}`],
    ['Email', cfg.contact.email, `mailto:${cfg.contact.email}`],
    ['Address', cfg.contact.address, null],
    ['Hours', cfg.contact.hours, null],
  ];
  rows.forEach(([label, value, href]) => {
    const item = el('div', { class: 'contact-info-item' });
    item.appendChild(el('div', { class: 'label', text: label }));
    if (href) {
      const link = el('a', { class: 'value', text: value, attrs: { href } });
      link.addEventListener('click', () => trackEvent('contact_click', { type: label.toLowerCase(), location: 'contact_section' }));
      item.appendChild(link);
    } else {
      item.appendChild(el('div', { class: 'value', text: value }));
    }
    info.appendChild(item);
  });

  const fieldsWrap = document.getElementById('contact-form-fields');
  cfg.contact.formFields.forEach((field, i) => {
    const fieldId = `contact-field-${i}`;
    const wrap = el('div', { class: 'form-field' });
    wrap.appendChild(el('label', { text: field.label, attrs: { for: fieldId } }));
    if (field.type === 'textarea') {
      wrap.appendChild(el('textarea', { attrs: { id: fieldId, name: fieldId, placeholder: field.placeholder } }));
    } else {
      wrap.appendChild(el('input', { attrs: { id: fieldId, name: fieldId, type: field.type, placeholder: field.placeholder } }));
    }
    fieldsWrap.appendChild(wrap);
  });

  document.getElementById('contact-submit').textContent = cfg.contact.submitLabel;

  document.getElementById('contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert("Thanks! This demo form doesn't send yet — wire it up to your backend or a form service.");
  });
}
