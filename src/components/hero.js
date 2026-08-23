import { trackEvent } from '../lib/analytics.js';

export function renderHero(cfg) {
  document.getElementById('hero-image').src = cfg.images.heroMain;
  document.getElementById('hero-badge').textContent = cfg.hero.badge;

  const primary = document.getElementById('hero-primary-cta');
  primary.textContent = cfg.hero.primaryCta.label;
  primary.href = cfg.hero.primaryCta.href;
  primary.addEventListener('click', () => trackEvent('cta_click', { location: 'hero', label: cfg.hero.primaryCta.label }));

  const secondary = document.getElementById('hero-secondary-cta');
  secondary.textContent = cfg.hero.secondaryCta.label;
  secondary.href = cfg.hero.secondaryCta.href;
  secondary.addEventListener('click', () => trackEvent('contact_click', { type: 'phone', location: 'hero' }));

  document.getElementById('hero-headline').innerHTML =
    `${cfg.hero.headlineLine1}<br>${cfg.hero.headlineLine2}<span class="accent">${cfg.hero.headlineAccent}</span>`;
  document.getElementById('hero-subtitle').textContent = cfg.hero.subtitle;

  document.getElementById('hero-lead').innerHTML =
    `${cfg.hero.lead} <strong>${cfg.hero.leadBold}</strong> ${cfg.hero.leadRest}`;
}
