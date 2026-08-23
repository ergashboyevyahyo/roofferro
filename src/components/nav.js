import { trackEvent } from '../lib/analytics.js';

export function renderNav(cfg) {
  const roofMark = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 14 12 5l9 9" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 12v7h12v-7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  document.getElementById('nav-brand').innerHTML = `<span class="nav-brand-mark">${roofMark}</span><span>${cfg.site.name}</span>`;

  const phone = document.getElementById('nav-phone');
  phone.textContent = cfg.site.phone;
  phone.href = cfg.site.phoneHref;
  phone.addEventListener('click', () => trackEvent('contact_click', { type: 'phone', location: 'nav' }));

  const cta = document.getElementById('nav-cta');
  cta.textContent = cfg.nav.cta.label;
  cta.href = cfg.nav.cta.href;
  cta.addEventListener('click', () => trackEvent('cta_click', { location: 'nav', label: cfg.nav.cta.label }));

  const mobileCallText = document.getElementById('mobile-call-text');
  mobileCallText.textContent = 'Get My Free Estimate';
  document.getElementById('mobile-call-bar').addEventListener('click', () => trackEvent('cta_click', { location: 'mobile_bar', label: 'Get My Free Estimate' }));
}
