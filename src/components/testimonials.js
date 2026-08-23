import { el } from '../lib/dom.js';

export function renderTestimonials(cfg) {
  document.getElementById('testimonials-title').textContent = cfg.testimonials.title;

  const track = document.getElementById('testimonial-track');
  cfg.testimonials.items.forEach((item) => {
    const card = el('div', { class: 'testimonial-card' });
    card.appendChild(el('p', { class: 'testimonial-quote', text: item.quote }));

    const footer = el('div', { class: 'testimonial-footer' });
    const person = el('div', { class: 'testimonial-person' });
    person.appendChild(el('div', { class: 'testimonial-avatar', text: item.name.charAt(0) }));
    const info = el('div');
    info.appendChild(el('div', { class: 'testimonial-name', text: item.name }));
    info.appendChild(el('div', { class: 'testimonial-location', text: item.location }));
    person.appendChild(info);
    footer.appendChild(person);
    footer.appendChild(el('div', { class: 'testimonial-date', text: item.date }));

    card.appendChild(footer);
    track.appendChild(card);
  });

  let index = 0;
  const cardWidth = () => track.firstElementChild ? track.firstElementChild.getBoundingClientRect().width + 24 : 0;
  const maxIndex = () => Math.max(0, cfg.testimonials.items.length - visibleCount());
  const visibleCount = () => (window.innerWidth >= 900 ? 2 : 1);

  function update() {
    index = Math.min(index, maxIndex());
    track.style.transform = `translateX(-${index * cardWidth()}px)`;
    const prevBtn = document.getElementById('reviews-prev');
    const nextBtn = document.getElementById('reviews-next');
    prevBtn.classList.toggle('carousel-btn-active', index > 0);
    prevBtn.disabled = index <= 0;
    nextBtn.classList.toggle('carousel-btn-active', index < maxIndex());
    nextBtn.disabled = index >= maxIndex();
  }

  document.getElementById('reviews-prev').addEventListener('click', () => {
    index = Math.max(0, index - 1);
    update();
  });
  document.getElementById('reviews-next').addEventListener('click', () => {
    index = Math.min(maxIndex(), index + 1);
    update();
  });
  window.addEventListener('resize', update);
  update();
}
