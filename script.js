// Set this to your official email (same as the one you put in the HTML pages)
const OFFICIAL_EMAIL = '[OFFICIAL EMAIL]';

document.documentElement.classList.add('js');
const menu = document.getElementById('menu'), nav = document.getElementById('nav');
const setMenu = open => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); };
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });

document.getElementById('year').textContent = new Date().getFullYear();
if (matchMedia('(max-width:760px)').matches) document.getElementById('toc').open = false;

const form = document.getElementById('del');
if (form) form.addEventListener('submit', e => {
  e.preventDefault();
  const msg = document.getElementById('msg');
  if (!OFFICIAL_EMAIL.includes('@')) { msg.textContent = 'This form is not active yet. Please contact us using the details at the end of this page.'; return; }
  const d = new FormData(form);
  const body = `Please delete my personal data.\n\nName: ${d.get('name')}\nMobile: ${d.get('mobile')}\nEmail: ${d.get('email') || '-'}`;
  location.href = `mailto:${OFFICIAL_EMAIL}?subject=${encodeURIComponent('Data Deletion Request')}&body=${encodeURIComponent(body)}`;
});
