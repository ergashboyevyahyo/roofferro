import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function setupSmoothScroll() {
  const lenis = new Lenis({
    duration: 1.1,
    smoothWheel: true,
  });

  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const id = link.getAttribute('href');
      if (id.length > 1 && document.querySelector(id)) {
        e.preventDefault();
        lenis.scrollTo(id, { offset: -24, duration: 1.2 });
      }
    });
  });

  return lenis;
}

function setupNavScrollState() {
  ScrollTrigger.create({
    trigger: '#nav-sentinel',
    start: 'top top',
    end: 99999,
    onUpdate: (self) => {
      document.getElementById('nav').classList.toggle('scrolled', self.scroll() > 40);
    },
  });
}

function setupHeroAnimation() {
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  tl.from('.nav-brand, .nav-pill li, .nav-phone, #nav-cta', {
    y: -16,
    opacity: 0,
    duration: 0.6,
    stagger: 0.05,
  })
    .from('.hero', { scale: 0.97, opacity: 0, duration: 0.9 }, '-=0.3')
    .from('.hero-badge', { y: 12, opacity: 0, duration: 0.5 }, '-=0.4')
    .from('.hero-cta-row .btn', { y: 16, opacity: 0, duration: 0.5, stagger: 0.08 }, '-=0.3')
    .from('.hero-headline', { y: 24, opacity: 0, duration: 0.8 }, '-=0.4')
    .from('.hero-subtitle', { y: 16, opacity: 0, duration: 0.7 }, '-=0.5')
    .from('.hero-lead', { y: 16, opacity: 0, duration: 0.7 }, '-=0.4');

  gsap.set('#hero-image', { transformOrigin: '50% 50%' });
  gsap.to('#hero-image', {
    scale: 1.15,
    ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.6 },
  });
}

function setupStatCounters() {
  document.querySelectorAll('.stat-value').forEach((node) => {
    const raw = node.textContent.trim();
    const match = raw.match(/[\d.,]+/);
    if (!match) return;
    const numeric = parseFloat(match[0].replace(/,/g, ''));
    if (Number.isNaN(numeric)) return;

    const prefix = raw.slice(0, match.index);
    const suffix = raw.slice(match.index + match[0].length);
    const hasComma = match[0].includes(',');
    const decimals = match[0].includes('.') ? match[0].split('.')[1].length : 0;
    const counter = { value: 0 };

    gsap.to(counter, {
      value: numeric,
      duration: 1.6,
      ease: 'power2.out',
      scrollTrigger: { trigger: node, start: 'top 90%', once: true },
      onUpdate: () => {
        const formatted = decimals
          ? counter.value.toFixed(decimals)
          : Math.round(counter.value).toLocaleString('en-US', {
              useGrouping: hasComma,
            });
        node.textContent = `${prefix}${formatted}${suffix}`;
      },
    });
  });
}

function reveal(selector, vars = {}, opts = {}) {
  gsap.utils.toArray(selector).forEach((target, i) => {
    gsap.fromTo(
      target,
      { y: 32, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
        delay: opts.stagger ? i * opts.stagger : 0,
        scrollTrigger: { trigger: target, start: 'top 88%' },
        ...vars,
      }
    );
  });
}

function setupScrollReveals() {
  reveal('.services-intro');
  reveal('.accordion-item', {}, { stagger: 0.08 });
  reveal('.stat-card', {}, { stagger: 0.08 });
  reveal('.work-header');
  reveal('.work-item', {}, { stagger: 0.06 });
  reveal('.reviews-header');
  reveal('.testimonial-card', {}, { stagger: 0.1 });
  reveal('#cta-section');
  reveal('.section-header');
  reveal('.contact-info-item', {}, { stagger: 0.08 });
  reveal('#contact-form');
  reveal('.footer-col', {}, { stagger: 0.06 });
}

function setupMagneticButtons() {
  document.querySelectorAll('.btn').forEach((btn) => {
    btn.addEventListener('mouseenter', () => {
      gsap.to(btn, { scale: 1.05, duration: 0.3, ease: 'power2.out' });
    });
    btn.addEventListener('mouseleave', () => {
      gsap.to(btn, { scale: 1, duration: 0.3, ease: 'power2.out' });
    });
  });
}

export function setupAnimations() {
  setupNavScrollState();
  setupHeroAnimation();
  setupStatCounters();
  setupScrollReveals();
  setupMagneticButtons();
  ScrollTrigger.refresh();
}
