// Alternar entre menú café y menú bar
const btnCafe = document.getElementById('btnCafe');
const btnBar = document.getElementById('btnBar');
const menuCafe = document.getElementById('menuCafe');
const menuBar = document.getElementById('menuBar');
const navCafe = document.getElementById('navCafe');
const navBar = document.getElementById('navBar');

btnCafe.addEventListener('click', () => {
  menuCafe.style.display = 'block';
  menuBar.style.display = 'none';
  navCafe.style.display = 'block';
  navBar.style.display = 'none';
  btnCafe.classList.add('active');
  btnBar.classList.remove('active');
});

btnBar.addEventListener('click', () => {
  menuCafe.style.display = 'none';
  menuBar.style.display = 'block';
  navCafe.style.display = 'none';
  navBar.style.display = 'block';
  btnBar.classList.add('active');
  btnCafe.classList.remove('active');
});

// Navegación suave (solo para enlaces internos)
document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
    // Si el enlace es externo (como qr.html), no se bloquea
  });
});

// Buscador
const searchInput = document.getElementById('searchInput');
searchInput.addEventListener('input', function() {
  const query = this.value.toLowerCase();
  document.querySelectorAll('section li').forEach(item => {
    const text = item.textContent.toLowerCase();
    item.style.display = text.includes(query) ? 'flex' : 'none';
  });
});

// Animaciones al hacer scroll
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('main section').forEach(sec => {
  observer.observe(sec);
});
