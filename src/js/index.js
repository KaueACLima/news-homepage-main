const nav = document.querySelector('.nav');
const toggleBtn = document.getElementById('menuToggle');
const closeBtn = document.getElementById('closeMenu');
const overlay = document.getElementById('menuOverlay');

// Alterna o menu (abrir/fechar)
function toggleMenu(open) {
  nav.classList.toggle('open', open);
  toggleBtn.setAttribute('aria-expanded', open);
}

// Eventos
toggleBtn.addEventListener('click', () => toggleMenu(true));
closeBtn.addEventListener('click', () => toggleMenu(false));
overlay.addEventListener('click', () => toggleMenu(false));