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

  renderWizard(cfg);
}

function renderWizard(cfg) {
  const choiceSteps = cfg.contact.wizard.steps;
  const totalSteps = choiceSteps.length + 1;
  const stepsWrap = document.getElementById('wizard-steps');
  const progressBar = document.getElementById('wizard-progress-bar');
  const stepCount = document.getElementById('wizard-step-count');
  const backBtn = document.getElementById('wizard-back');
  const nextBtn = document.getElementById('wizard-next');
  const form = document.getElementById('contact-form');

  const answers = {};
  let current = 0;

  choiceSteps.forEach((step, i) => {
    const stepEl = el('div', { class: 'wizard-step' });
    stepEl.appendChild(el('h3', { class: 'wizard-question', text: step.question }));
    const options = el('div', { class: 'wizard-options' });
    step.options.forEach((label) => {
      const btn = el('button', {
        class: 'wizard-option',
        text: label,
        attrs: { type: 'button' },
      });
      btn.addEventListener('click', () => {
        options.querySelectorAll('.wizard-option').forEach((o) => o.classList.remove('selected'));
        btn.classList.add('selected');
        answers[step.field] = label;
        trackEvent('wizard_step', { step: i + 1, field: step.field, value: label });
        setTimeout(() => goTo(current + 1), 220);
      });
      options.appendChild(btn);
    });
    stepEl.appendChild(options);
    stepsWrap.appendChild(stepEl);
  });

  const finalStepEl = el('div', { class: 'wizard-step' });
  finalStepEl.appendChild(el('h3', { class: 'wizard-question', text: 'Almost done — how should we reach you?' }));
  cfg.contact.formFields.forEach((field) => {
    const fieldId = `contact-field-${field.name}`;
    const wrap = el('div', { class: 'form-field' });
    wrap.appendChild(el('label', { text: field.label, attrs: { for: fieldId } }));
    wrap.appendChild(
      el('input', { attrs: { id: fieldId, name: field.name, type: field.type, placeholder: field.placeholder, required: 'required' } })
    );
    finalStepEl.appendChild(wrap);
  });
  stepsWrap.appendChild(finalStepEl);

  const stepEls = stepsWrap.querySelectorAll('.wizard-step');

  function update() {
    stepEls.forEach((s, i) => s.classList.toggle('active', i === current));
    progressBar.style.width = `${((current + 1) / totalSteps) * 100}%`;
    stepCount.textContent = `Step ${current + 1} of ${totalSteps}`;
    backBtn.classList.toggle('hidden', current === 0);

    const onFinalStep = current === choiceSteps.length;
    nextBtn.classList.toggle('hidden', !onFinalStep);
    if (onFinalStep) {
      nextBtn.type = 'submit';
      nextBtn.textContent = cfg.contact.submitLabel;
    }
  }

  function goTo(step) {
    current = Math.max(0, Math.min(totalSteps - 1, step));
    update();
  }

  backBtn.addEventListener('click', () => goTo(current - 1));

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const finalInputs = stepEls[stepEls.length - 1].querySelectorAll('input');
    const contactInfo = {};
    let valid = true;
    finalInputs.forEach((input) => {
      contactInfo[input.name] = input.value.trim();
      if (!input.value.trim()) valid = false;
    });
    if (!valid) {
      finalInputs[0].closest('.wizard-step').classList.add('invalid');
      return;
    }

    const lead = { ...answers, ...contactInfo };
    trackEvent('lead_submit', lead);
    console.log('Lead captured (wire this up to a backend/CRM):', lead);
    alert("Thanks! This demo form doesn't send yet — wire it up to your backend or a form service.");
  });

  update();
}
