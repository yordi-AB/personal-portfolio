// Runs after the page is parsed (script uses defer)
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

// 1. Dynamic greeting based on time of day
const hour = new Date().getHours();
$('#greeting').textContent = hour < 12 ? 'Good morning!' : hour < 18 ? 'Good afternoon!' : 'Good evening!';

// 2. Dark / light theme, remembered with localStorage
const root = document.documentElement, themeBtn = $('#theme-btn');
function setTheme(t) {
  root.dataset.theme = t;
  themeBtn.textContent = t === 'dark' ? 'Light' : 'Dark';
  try { localStorage.setItem('theme', t); } catch (e) {}
}
let saved = null;
try { saved = localStorage.getItem('theme'); } catch (e) {}
setTheme(saved || 'dark'); // dark is the default theme
themeBtn.addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));

// 3. Mobile menu
const nav = $('#nav'), menuBtn = $('#menu-btn');
menuBtn.addEventListener('click', () => {
  menuBtn.setAttribute('aria-expanded', nav.classList.toggle('open'));
});
$$('#nav a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false');
}));

// 4. Animated skill bars (fill when scrolled into view)
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.style.width = e.target.dataset.level + '%'; io.unobserve(e.target); }
}));
$$('.bar i').forEach(b => io.observe(b));

// 5. Project filtering
$$('.chip').forEach(chip => chip.addEventListener('click', () => {
  $$('.chip').forEach(c => c.classList.remove('active'));
  chip.classList.add('active');
  $$('.card').forEach(card => {
    card.hidden = chip.dataset.filter !== 'all' && card.dataset.cat !== chip.dataset.filter;
  });
}));

// 6. Project details modal
const modal = $('#modal');
$$('.link-btn').forEach(btn => btn.addEventListener('click', () => {
  $('#modal-title').textContent = btn.dataset.title;
  $('#modal-text').textContent = btn.dataset.detail;
  modal.showModal();
}));
$('#modal-close').addEventListener('click', () => modal.close());

// 7. Contact form validation with clear error messages
const form = $('#contact-form');
const rules = {
  name: v => v.trim().length >= 2 || 'Enter your name (at least 2 characters).',
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Enter a valid email, like name@example.com.',
  phone: v => v === '' || /^[0-9+ ]{7,15}$/.test(v) || 'Use 7–15 digits, spaces or +.',
  message: v => v.trim().length >= 10 || 'Write at least 10 characters.'
};
function check(field) {
  const result = rules[field.name](field.value);
  $('#' + field.name + '-err').textContent = result === true ? '' : result;
  field.classList.toggle('invalid', result !== true);
  return result === true;
}
$$('input, textarea', form).forEach(f => f.addEventListener('blur', () => check(f)));
form.addEventListener('submit', e => {
  e.preventDefault();
  const ok = $$('input, textarea', form).map(check).every(Boolean);
  const status = $('#form-status');
  if (ok) { status.textContent = 'Thank you! Your message is ready to send (demo only).'; form.reset(); }
  else { status.textContent = ''; }
});
