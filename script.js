document.documentElement.classList.add('js');

// Mobile navigation (smooth scrolling is handled in CSS)
const toggle = document.querySelector('.toggle');
const menu = document.getElementById('menu');
const setMenu = (open) => {
  menu.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
};
toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); toggle.focus(); }
});

document.getElementById('year').textContent = new Date().getFullYear();

// Fallback: remove the photo if it is missing, so the initials show
const photo = document.querySelector('.frame img');
if (photo.complete && !photo.naturalWidth) photo.remove();
else photo.addEventListener('error', () => photo.remove());
