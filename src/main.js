// Roofferro — renders the whole page from config.json so content/style stays editable in one place.
import './styles/styles.css';

import { applyTokens } from './lib/tokens.js';
import { renderTrustStrip } from './components/trustStrip.js';
import { renderNav } from './components/nav.js';
import { renderHero } from './components/hero.js';
import { renderServices } from './components/services.js';
import { renderWork } from './components/work.js';
import { renderTestimonials } from './components/testimonials.js';
import { renderCta } from './components/cta.js';
import { renderContact } from './components/contact.js';
import { renderFooter } from './components/footer.js';
import { setupSmoothScroll, setupAnimations } from './animations/index.js';

async function init() {
  const res = await fetch('/config.json');
  const cfg = await res.json();

  applyTokens(cfg);
  renderTrustStrip(cfg);
  renderNav(cfg);
  renderHero(cfg);
  renderServices(cfg);
  renderWork(cfg);
  renderTestimonials(cfg);
  renderCta(cfg);
  renderContact(cfg);
  renderFooter(cfg);

  setupSmoothScroll();
  setupAnimations();
}

init();
