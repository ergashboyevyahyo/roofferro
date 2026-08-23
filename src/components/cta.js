import { trackEvent } from '../lib/analytics.js';

export function renderCta(cfg) {
  const section = document.getElementById('cta-section');
  section.style.backgroundImage = `url("${cfg.images.ctaBackground}")`;
  document.getElementById('cta-headline').innerHTML =
    `${cfg.cta.headline}<br><span class="accent">${cfg.cta.headlineAccent}</span>`;
  document.getElementById('cta-subtitle').textContent = cfg.cta.subtitle;
  const primary = document.getElementById('cta-primary');
  primary.textContent = cfg.cta.primaryCta.label;
  primary.href = cfg.cta.primaryCta.href;
  primary.addEventListener('click', () => trackEvent('cta_click', { location: 'mid_page_cta', label: cfg.cta.primaryCta.label }));
}
