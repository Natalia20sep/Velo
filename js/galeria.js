/* Catálogo de la galería. Cada nombre corresponde a un original y a dos
   versiones JPEG en imagenes/galeria/miniaturas y ampliadas. */
const nombres = [
  'Alara y Amara (1)', 'Elías y Charles (1)', 'Elías y Livya (4)',
  'Elias y Lysara (3)', 'Elías y Vera (1)', 'Garret y Elías (1)',
  'Garret y Lysara (1)', 'Garret y Sylas (1)', 'Hera y Lysara (3)',
  'Hera y Riccardo (1)', 'Kael y Garret (1)', 'Kael y Vera (7)',
  'Kassian y Simone (1)', 'Selene y Garret (1)', 'Simone y Lysara (1)',
  'Syra y Elias (2)', 'Syra y Selene (3)', 'Syra y Vera (3)'
];

const grid = document.getElementById('galleryGrid');
const visor = document.getElementById('lightbox');
const imagen = document.getElementById('lightboxImage');
const contador = document.getElementById('imageCounter');
const cerrar = document.getElementById('closeLightbox');
const anterior = document.getElementById('prevImage');
const siguiente = document.getElementById('nextImage');
let actual = 0;
let ultimoBoton = null;

function titulo(nombre) {
  return nombre.replace(/\s*\(\d+\)$/, '');
}

function mostrarImagen() {
  imagen.src = `../../imagenes/galeria/ampliadas/${nombres[actual]}.jpg`;
  imagen.alt = titulo(nombres[actual]);
  contador.textContent = `${actual + 1} / ${nombres.length} · ${titulo(nombres[actual])}`;
}

function abrir(indice, boton) {
  actual = indice;
  ultimoBoton = boton;
  mostrarImagen();
  visor.classList.add('open');
  visor.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  cerrar.focus();
}

function cerrarVisor() {
  visor.classList.remove('open');
  visor.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  ultimoBoton?.focus();
}

nombres.forEach((nombre, indice) => {
  const boton = document.createElement('button');
  boton.type = 'button';
  boton.className = 'gallery-item';
  boton.setAttribute('aria-label', `Ampliar imagen de ${titulo(nombre)}`);
  const miniatura = document.createElement('img');
  miniatura.src = `../../imagenes/galeria/miniaturas/${nombre}.jpg`;
  miniatura.alt = titulo(nombre);
  miniatura.loading = 'lazy';
  miniatura.decoding = 'async';
  boton.append(miniatura);
  boton.addEventListener('click', () => abrir(indice, boton));
  grid.append(boton);
});

anterior.addEventListener('click', () => {
  actual = (actual - 1 + nombres.length) % nombres.length;
  mostrarImagen();
});
siguiente.addEventListener('click', () => {
  actual = (actual + 1) % nombres.length;
  mostrarImagen();
});
cerrar.addEventListener('click', cerrarVisor);
visor.addEventListener('click', evento => { if (evento.target === visor) cerrarVisor(); });
document.addEventListener('keydown', evento => {
  if (!visor.classList.contains('open')) return;
  if (evento.key === 'Escape') cerrarVisor();
  if (evento.key === 'ArrowLeft') anterior.click();
  if (evento.key === 'ArrowRight') siguiente.click();
});
