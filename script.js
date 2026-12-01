const modal = document.getElementById('contact-modal');
const form = document.getElementById('contact-form');
const serviceField = document.getElementById('client-service');
const menuButton = document.querySelector('.menu-toggle');
const mobileNav = document.getElementById('mobile-nav');
let previousFocus = null;

function closeMenu() {
  mobileNav.hidden = true;
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Abrir menu');
}
function openContact(service) {
  closeMenu();
  previousFocus = document.activeElement;
  if (service) serviceField.value = service;
  modal.hidden = false;
  document.body.classList.add('modal-open');
  document.getElementById('client-name').focus();
}
function closeContact() {
  modal.hidden = true;
  document.body.classList.remove('modal-open');
  previousFocus?.focus();
}

document.querySelectorAll('[data-open-contact]').forEach(button => button.addEventListener('click', () => openContact(button.dataset.service)));
document.querySelectorAll('[data-close-contact]').forEach(button => button.addEventListener('click', closeContact));
menuButton.addEventListener('click', () => {
  const opening = mobileNav.hidden;
  mobileNav.hidden = !opening;
  menuButton.setAttribute('aria-expanded', String(opening));
  menuButton.setAttribute('aria-label', opening ? 'Fechar menu' : 'Abrir menu');
});
mobileNav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('click', event => {
  if (!mobileNav.hidden && !mobileNav.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') { if (!modal.hidden) closeContact(); else closeMenu(); }
  if (event.key === 'Tab' && !modal.hidden) {
    const focusable = [...modal.querySelectorAll('button, input, select, textarea')].filter(el => !el.disabled);
    if (event.shiftKey && document.activeElement === focusable[0]) { event.preventDefault(); focusable.at(-1).focus(); }
    else if (!event.shiftKey && document.activeElement === focusable.at(-1)) { event.preventDefault(); focusable[0].focus(); }
  }
});
form.addEventListener('submit', event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const name = form.elements.name.value.trim();
  const service = form.elements.service.value;
  const note = form.elements.note.value.trim();
  if (!name || !service) return;
  const message = `Olá, Studio FisioLeve! Meu nome é ${name}.\nTenho interesse em: ${service}.${note ? `\nObservação: ${note}` : ''}\nGostaria de saber mais e agendar um horário.`;
  const url = `https://wa.me/5521983611693?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
});
document.getElementById('year').textContent = new Date().getFullYear();
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
  }), {threshold: .08});
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
} else document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
window.addEventListener('scroll', () => document.querySelector('.site-header').classList.toggle('scrolled', window.scrollY > 90), {passive:true});
