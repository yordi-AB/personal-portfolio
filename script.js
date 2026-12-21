const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

// Set the page theme and remember the visitor's choice.
const themeButton = $('#theme-btn');
let theme = 'dark';
try { theme = localStorage.getItem('portfolio-theme') || 'dark'; } catch (_) {}
function setTheme(value) {
  document.documentElement.dataset.theme = value;
  themeButton.textContent = value === 'dark' ? '☼' : '☾';
  try { localStorage.setItem('portfolio-theme', value); } catch (_) {}
}
setTheme(theme);
themeButton.addEventListener('click', () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'));

// Mobile navigation.
const nav = $('#nav');
const menuButton = $('#menu-btn');
function setMenu(isOpen) {
  nav.classList.toggle('open', isOpen);
  menuButton.textContent = isOpen ? '✕' : '☰';
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
}
menuButton.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
// Close the menu after choosing a link, tapping outside it, or pressing Escape.
$$('#nav a').forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('click', event => {
  if (!nav.contains(event.target) && !menuButton.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') setMenu(false);
});

// Animate skill progress bars when they enter the viewport.
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.width = `${entry.target.dataset.level}%`;
      observer.unobserve(entry.target);
    }
  }), { threshold: .3 });
  $$('.progress i').forEach(bar => observer.observe(bar));
} else {
  $$('.progress i').forEach(bar => bar.style.width = `${bar.dataset.level}%`);
}

// Filter the project cards.
$$('.filter').forEach(button => button.addEventListener('click', () => {
  $$('.filter').forEach(item => item.classList.toggle('active', item === button));
  $$('.project-card').forEach(card => {
    card.hidden = button.dataset.filter !== 'all' && card.dataset.category !== button.dataset.filter;
  });
}));

// Open project details in an accessible dialog.
const modal = $('#project-modal');
$$('.details-btn').forEach(button => button.addEventListener('click', () => {
  $('#modal-title').textContent = button.dataset.title;
  $('#modal-detail').textContent = button.dataset.detail;
  modal.showModal();
}));
function closeModal() { modal.close(); }
$('#modal-close').addEventListener('click', closeModal);
$('#modal-done').addEventListener('click', closeModal);

// Validate the contact form. This demo validates locally; it does not send email.
const form = $('#contact-form');
const validators = {
  name: value => value.trim().length >= 2 || 'Please enter at least 2 characters.',
  email: value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) || 'Please enter a valid email address.',
  subject: value => value.trim().length >= 3 || 'Please enter a subject.',
  message: value => value.trim().length >= 10 || 'Please enter at least 10 characters.'
};
function validate(field) {
  const result = validators[field.name](field.value);
  $(`#${field.name}-err`).textContent = result === true ? '' : result;
  field.classList.toggle('invalid', result !== true);
  return result === true;
}
$$('input, textarea', form).forEach(field => field.addEventListener('blur', () => validate(field)));
form.addEventListener('submit', event => {
  event.preventDefault();
  const valid = $$('input, textarea', form).map(validate).every(Boolean);
  $('#form-status').textContent = valid
    ? 'Thank you! The form is valid. Connect an email service to receive messages.'
    : 'Please correct the highlighted fields.';
  if (valid) form.reset();
});
