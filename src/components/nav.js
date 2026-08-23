import { el } from '../lib/dom.js';
import { trackEvent } from '../lib/analytics.js';

export function renderNav(cfg) {
  const roofMark = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 14 12 5l9 9" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 12v7h12v-7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  document.getElementById('nav-brand').innerHTML = `<span class="nav-brand-mark">${roofMark}</span><span>${cfg.site.name}</span>`;

  const links = document.getElementById('nav-links');
  const indicator = document.getElementById('nav-indicator');
  cfg.nav.links.forEach((link, i) => {
    const li = el('li', { class: i === 0 ? 'active' : '' });
    const a = el('a', { text: link.label, attrs: { href: link.href } });
    li.appendChild(a);
    links.appendChild(li);
    li.addEventListener('click', () => setActive(li));
  });

  function setActive(li) {
    links.querySelectorAll('li').forEach((n) => n.classList.remove('active'));
    li.classList.add('active');
    moveIndicator(li);
  }

  function moveIndicator(li) {
    indicator.style.width = `${li.offsetWidth}px`;
    indicator.style.transform = `translateX(${li.offsetLeft}px)`;
  }

  requestAnimationFrame(() => {
    const first = links.querySelector('li.active');
    if (first) moveIndicator(first);
  });
  window.addEventListener('resize', () => {
    const active = links.querySelector('li.active');
    if (active) moveIndicator(active);
  });

  const liNodes = links.querySelectorAll('li');
  const sectionTargets = cfg.nav.links
    .map((link, i) => ({ el: document.querySelector(link.href), li: liNodes[i] }))
    .filter((s) => s.el && s.li);

  if (sectionTargets.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const match = sectionTargets.find((s) => s.el === entry.target);
          if (match) setActive(match.li);
        });
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );
    sectionTargets.forEach((s) => observer.observe(s.el));
  }

  const phone = document.getElementById('nav-phone');
  phone.textContent = cfg.site.phone;
  phone.href = cfg.site.phoneHref;
  phone.addEventListener('click', () => trackEvent('contact_click', { type: 'phone', location: 'nav' }));

  const cta = document.getElementById('nav-cta');
  cta.textContent = cfg.nav.cta.label;
  cta.href = cfg.nav.cta.href;
  cta.addEventListener('click', () => trackEvent('cta_click', { location: 'nav', label: cfg.nav.cta.label }));

  const burger = document.getElementById('nav-burger');
  burger.addEventListener('click', () => {
    const willOpen = !burger.classList.contains('open');
    burger.classList.toggle('open', willOpen);
    links.classList.toggle('open', willOpen);
    burger.setAttribute('aria-expanded', String(willOpen));
  });
  links.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
    burger.classList.remove('open');
    links.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  }));

  const mobileCallText = document.getElementById('mobile-call-text');
  mobileCallText.textContent = 'Get My Free Estimate';
  document.getElementById('mobile-call-bar').addEventListener('click', () => trackEvent('cta_click', { location: 'mobile_bar', label: 'Get My Free Estimate' }));
}
