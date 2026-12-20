// Navegación móvil de la portada.
const toggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('#menu');
if (toggle && menu) {
  toggle.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    menu.classList.toggle('open', !expanded);
  });
  menu.addEventListener('click', event => {
    if (event.target.closest('a')) {
      toggle.setAttribute('aria-expanded', 'false');
      menu.classList.remove('open');
    }
  });
}

// Los mismos apartados del resto de la web, accesibles con ratón o teclado.
document.querySelectorAll('.topbar .nav-dropdown').forEach(dropdown => {
  const button = dropdown.querySelector('button');
  const close = () => { dropdown.classList.remove('is-open'); button.setAttribute('aria-expanded', 'false'); };
  button.addEventListener('click', () => {
    const opening = !dropdown.classList.contains('is-open');
    document.querySelectorAll('.topbar .nav-dropdown').forEach(item => {
      item.classList.remove('is-open');
      item.querySelector('button').setAttribute('aria-expanded', 'false');
    });
    dropdown.classList.toggle('is-open', opening);
    button.setAttribute('aria-expanded', String(opening));
  });
  dropdown.addEventListener('focusout', event => { if (!dropdown.contains(event.relatedTarget)) close(); });
  document.addEventListener('click', event => { if (!dropdown.contains(event.target)) close(); });
  dropdown.addEventListener('keydown', event => { if (event.key === 'Escape') { close(); button.focus(); } });
});


// Cuatro retratos distintos en cada visita, a partir del directorio compartido.
(() => {
  const grid = document.querySelector('#personajes .character-grid');
  const people = window.VELO_RELATIONS_DATA?.people;
  if (!grid || !Array.isArray(people) || people.length < 4) return;

  let previous = [];
  try { previous = JSON.parse(sessionStorage.getItem('velo-portada-personajes') || '[]'); } catch { /* La portada también funciona sin almacenamiento. */ }
  if (!Array.isArray(previous)) previous = [];
  const eligible = people.filter(person => person.id && person.name && person.portrait && !person.portraitPending);
  const fresh = eligible.filter(person => !previous.includes(person.id));
  const pool = fresh.length >= 4 ? fresh : eligible;
  const shuffled = [...pool];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  const selected = shuffled.slice(0, 4);
  if (selected.length < 4) return;

  const cards = selected.map(person => {
    const link = document.createElement('a');
    link.className = 'portrait';
    link.href = `personajes/expedientes/expediente.html?personaje=${encodeURIComponent(person.id)}`;
    const image = document.createElement('img');
    image.src = person.portrait.replace(/^\.\.\/\.\.\//, '');
    const name = person.id === 'hera' ? 'Hera' : person.name;
    image.alt = `Retrato de ${name}`;
    image.loading = 'lazy';
    image.decoding = 'async';
    const caption = document.createElement('div');
    const heading = document.createElement('h3');
    heading.textContent = name;
    caption.append(heading);
    link.append(image, caption);
    return link;
  });
  grid.replaceChildren(...cards);
  try { sessionStorage.setItem('velo-portada-personajes', JSON.stringify(selected.map(person => person.id))); } catch { /* La selección sigue siendo aleatoria. */ }
})();
