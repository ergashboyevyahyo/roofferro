export function applyTokens(cfg) {
  const root = document.documentElement.style;
  const c = cfg.colors, f = cfg.fonts, t = cfg.typeScale, s = cfg.spacing, r = cfg.radius, l = cfg.layout;

  root.setProperty('--color-canvas', c.canvas);
  root.setProperty('--color-surface', c.surface);
  root.setProperty('--color-surface-warm', c.surfaceWarm);
  root.setProperty('--color-asphalt', c.asphalt);
  root.setProperty('--color-slate', c.slate);
  root.setProperty('--color-ink', c.ink);
  root.setProperty('--color-muted', c.muted);
  root.setProperty('--color-hazard', c.hazard);
  root.setProperty('--color-hazard-dark', c.hazardDark);
  root.setProperty('--color-hazard-text', c.hazardText);
  root.setProperty('--color-patina', c.patina);
  root.setProperty('--color-pill-dark-bg', c.pillDarkBg);
  root.setProperty('--color-pill-dark-text', c.pillDarkText);
  root.setProperty('--color-pill-light-bg', c.pillLightBg);
  root.setProperty('--color-pill-light-text', c.pillLightText);
  root.setProperty('--color-whiteout', c.whiteout);
  root.setProperty('--color-border', c.border);

  root.setProperty('--font-control', f.control);
  root.setProperty('--font-control-tnt', f.controlTnt);
  root.setProperty('--font-mono', f.mono);

  root.setProperty('--text-caption', t.caption.size);
  root.setProperty('--text-body', t.body.size);
  root.setProperty('--text-subheading', t.subheading.size);
  root.setProperty('--text-heading', t.heading.size);
  root.setProperty('--text-heading-lg', t.headingLg.size);

  Object.entries(s).forEach(([k, v]) => root.setProperty(`--spacing-${k}`, v));

  root.setProperty('--radius-cards', r.cards);
  root.setProperty('--radius-pills', r.pills);
  root.setProperty('--radius-images', r.images);
  root.setProperty('--radius-inputs', r.inputs);
  root.setProperty('--radius-buttons', r.buttons);
  root.setProperty('--radius-notch', r.notch);

  root.setProperty('--page-max-width', l.maxWidth);
  root.setProperty('--section-gap', l.sectionGap);
  root.setProperty('--card-padding', l.cardPadding);
  root.setProperty('--element-gap', l.elementGap);

  document.title = `${cfg.site.name} — ${cfg.hero.headlineLine1} ${cfg.hero.headlineLine2}${cfg.hero.headlineAccent}`.replace(/\s+/g, ' ');
}
