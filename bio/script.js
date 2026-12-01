const modal = document.getElementById('contact-modal');
const openButton = document.getElementById('open-contact');
const closeButton = document.getElementById('close-contact');
const closeBackdrop = document.getElementById('close-backdrop');
const form = document.getElementById('contact-form');

function openContact() {
  modal.hidden = false;
  document.body.classList.add('modal-open');
  document.getElementById('client-name').focus();
}
function closeContact() {
  modal.hidden = true;
  document.body.classList.remove('modal-open');
  openButton.focus();
}
openButton.addEventListener('click', openContact);
closeButton.addEventListener('click', closeContact);
closeBackdrop.addEventListener('click', closeContact);
document.addEventListener('keydown', event => {
  if (modal.hidden) return;
  if (event.key === 'Escape') closeContact();
  if (event.key === 'Tab') {
    const items = [...modal.querySelectorAll('button, input, select, textarea')].filter(el => !el.disabled);
    if (event.shiftKey && document.activeElement === items[0]) { event.preventDefault(); items.at(-1).focus(); }
    else if (!event.shiftKey && document.activeElement === items.at(-1)) { event.preventDefault(); items[0].focus(); }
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
  window.open(`https://wa.me/5521983611693?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
});
