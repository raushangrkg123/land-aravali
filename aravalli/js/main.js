'use strict';

/* ===== Edit these before going live ===== */
const CONFIG = {
  whatsapp: '',  // your number with country code, digits only, e.g. '91XXXXXXXXXX'
  email: 'hello@aravallilandestates.com',
  formEndpoint: ''  // optional: a form backend URL. Empty = open the visitor's email app
};

const whatsappUrl = (text) =>
  CONFIG.whatsapp ? `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}` : null;

/* WhatsApp links fall back to their normal href until a number is set */
document.querySelectorAll('[data-whatsapp]').forEach((link) => {
  const url = whatsappUrl(link.dataset.whatsapp);
  if (url) Object.assign(link, { href: url, target: '_blank', rel: 'noopener' });
});

document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

/* Close the mobile menu after picking a link */
const menu = document.getElementById('mainNav');
menu?.addEventListener('click', (e) => {
  if (e.target.closest('a') && menu.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(menu).hide();
});

/* Forms: validation, then send */
const isContact = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ||
  (/^\+?[\d\s()-]+$/.test(v) && v.replace(/\D/g, '').length >= 10);

document.querySelectorAll('.enquiry-form').forEach((form) => {
  const contact = form.querySelector('[data-contact]');
  const status = form.querySelector('.form-status');
  contact?.addEventListener('input', () =>
    contact.setCustomValidity(isContact(contact.value.trim()) ? '' : 'invalid'));

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    contact?.dispatchEvent(new Event('input'));
    form.classList.add('was-validated');
    if (!form.checkValidity()) { form.querySelector(':invalid').focus(); return; }

    const data = new FormData(form);
    if (CONFIG.formEndpoint) {
      const button = form.querySelector('[type="submit"]');
      button.disabled = true;
      try {
        const res = await fetch(CONFIG.formEndpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
        if (!res.ok) throw new Error(res.status);
        form.reset();
        form.classList.remove('was-validated');
        status.textContent = 'Thank you. We have received your details.';
      } catch {
        status.textContent = `Could not send. Please email ${CONFIG.email}.`;
      } finally {
        button.disabled = false;
      }
    } else {
      const body = [...data].map(([k, v]) => `${k}: ${v}`).join('\n');
      location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(form.dataset.subject)}&body=${encodeURIComponent(body)}`;
      status.textContent = `Your email app should open. If it does not, write to ${CONFIG.email}.`;
    }
  });
});

/* Gentle reveal on scroll */
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) { entry.target.classList.add('shown'); observer.unobserve(entry.target); }
  }), { rootMargin: '0px 0px -40px' });
  document.querySelectorAll('.region, .land-card, .steps li, .principles > div').forEach((el) => {
    el.classList.add('reveal');
    observer.observe(el);
  });
}
