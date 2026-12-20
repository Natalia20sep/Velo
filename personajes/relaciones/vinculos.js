/* Relaciones: explora los vínculos a partir de los datos compartidos del mundo. */
(() => {
  const data = window.VELO_RELATIONS_DATA;
  if (!data) return;

  const people = new Map(data.people.map(person => [person.id, person]));
  const list = document.getElementById('bonds-people');
  const detail = document.getElementById('bonds-detail');
  const search = document.getElementById('people-search');
  const empty = document.getElementById('people-empty');
  const count = document.getElementById('people-count');
  if (!list || !detail || !search || !empty || !count) return;

  const categories = [
    ['Todos', 'Todos'], ['Familia', 'Familia'], ['Personal', 'Personal'],
    ['Profesional', 'Profesional'], ['Estratégica', 'Estratégica'], ['Conflicto', 'Conflicto']
  ];
  const params = new URLSearchParams(location.search);
  // Los enlaces directos conservan su personaje; al recargar se descubre otro.
  const navigation = performance.getEntriesByType?.('navigation')[0];
  const requested = params.get('personaje');
  let previous = null;
  try { previous = sessionStorage.getItem('velo-relaciones-personaje'); } catch { /* Se puede navegar sin almacenamiento. */ }
  const candidates = data.people.filter(person => person.id !== previous);
  const randomPerson = () => {
    const pool = candidates.length ? candidates : data.people;
    return pool[Math.floor(Math.random() * pool.length)]?.id;
  };
  const initialPerson = navigation?.type !== 'reload' && people.has(requested) ? requested : randomPerson();
  let selected = initialPerson;
  if (navigation?.type === 'reload' && requested) {
    try { const url = new URL(location.href); url.searchParams.delete('personaje'); history.replaceState(null, '', url); } catch { /* El navegador puede restringir las URL locales. */ }
  }
  try { sessionStorage.setItem('velo-relaciones-personaje', initialPerson || ''); } catch { /* La selección sigue siendo aleatoria. */ }
  let category = 'Todos';
  const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[char]));
  const normalize = value => String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const portrait = (person, className = '') => `<img class="${className}" src="${esc(person.portrait)}" alt="" loading="lazy" onerror="this.hidden=true">`;
  const linksFor = id => data.relationships.filter(link => link.a === id || link.b === id);

  function renderPeople() {
    const query = normalize(search.value.trim());
    const found = data.people.filter(person => normalize(`${person.name} ${person.alias}`).includes(query)).sort((a,b) => a.name.localeCompare(b.name, 'es'));
    count.textContent = `${found.length} ${found.length === 1 ? 'persona' : 'personas'}`;
    empty.hidden = found.length > 0;
    list.innerHTML = found.map(person => `<button class="bonds-person" type="button" data-person="${esc(person.id)}" aria-pressed="${person.id === selected}">${portrait(person)}<span>${esc(person.name)}${person.alias ? `<small>${esc(person.alias)}</small>` : ''}</span></button>`).join('');
  }

  function renderDetail() {
    const person = people.get(selected);
    if (!person) return;
    const all = linksFor(selected);
    const links = all.filter(link => category === 'Todos' || link.categories.includes(category)).filter(link => people.has(link.a === selected ? link.b : link.a)).sort((a,b) => people.get(a.a === selected ? a.b : a.a).name.localeCompare(people.get(b.a === selected ? b.b : b.a).name, 'es'));
    const extras = data.externalReferences?.[selected] || [];
    const events = (data.events || []).filter(event => event.people.includes(selected));
    const amount = all.length === 1 ? '1 vínculo registrado' : `${all.length} vínculos registrados`;
    detail.innerHTML = `
      <div class="bonds-feature">
        ${portrait(person, 'bonds-feature-portrait')}
        <div><p class="bonds-kicker">Su historia con los demás</p><h2>${esc(person.name)}</h2>${person.alias ? `<p class="bonds-feature-alias">${esc(person.alias)}</p>` : ''}<p class="bonds-feature-copy">${esc(amount)}. Explora sus conexiones y selecciona otro nombre para seguir su historia.</p><a class="bonds-dossier-link" href="${esc(person.dossier)}">Ver expediente <span aria-hidden="true">↗</span></a></div>
      </div>
      <div class="bonds-content-head"><div><p class="bonds-kicker">Personas e historias</p><h3>Sus vínculos</h3></div><span class="bonds-count" aria-live="polite">${links.length} ${links.length === 1 ? 'vínculo' : 'vínculos'}${category !== 'Todos' ? ` · ${esc(category)}` : ''}</span></div>
      <div class="bonds-filters" role="group" aria-label="Filtrar por tipo de vínculo">${categories.map(([id,label]) => `<button class="bonds-filter" type="button" data-category="${esc(id)}" aria-pressed="${id === category}">${esc(label)}</button>`).join('')}</div>
      <div class="bonds-links">${links.map(link => { const other = people.get(link.a === selected ? link.b : link.a); return `<article class="bonds-link"><div class="bonds-link-top">${portrait(other)}<div><h4><button type="button" data-person="${esc(other.id)}">${esc(other.name)}</button></h4><span class="bonds-link-type">${esc(link.type)}</span></div></div><p>${esc(link.description)}</p></article>`; }).join('')}</div>
      ${!links.length ? '<p class="bonds-empty">No hay vínculos registrados en esta categoría.</p>' : ''}
      ${category === 'Todos' && extras.length ? `<div class="bonds-more"><h3>También forman parte de su historia</h3>${extras.map(item => `<p><strong>${esc(item.name)}</strong> · ${esc(item.text)}</p>`).join('')}</div>` : ''}
      ${category === 'Todos' && events.length ? `<div class="bonds-more"><h3>Acontecimientos relacionados</h3>${events.map(item => `<p><strong>${esc(item.title)}</strong> · ${esc(item.description)}</p>`).join('')}</div>` : ''}`;
  }

  function selectPerson(id, updateUrl = true) {
    if (!people.has(id)) return;
    selected = id;
    category = 'Todos';
    renderPeople();
    renderDetail();
    if (updateUrl) {
      try { const url = new URL(location.href); url.searchParams.set('personaje', id); history.pushState({ personaje: id }, '', url); } catch { /* Algunos navegadores no permiten modificar el historial de archivos locales. */ }
    }
  }

  search.addEventListener('input', renderPeople);
  document.addEventListener('click', event => {
    const person = event.target.closest('[data-person]');
    const filter = event.target.closest('[data-category]');
    if (person && people.has(person.dataset.person)) {
      const fromDetail = Boolean(person.closest('#bonds-detail'));
      selectPerson(person.dataset.person);
      if (fromDetail) detail.focus({ preventScroll: true });
      else if (window.matchMedia('(max-width: 900px)').matches) detail.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (filter && categories.some(([id]) => id === filter.dataset.category)) {
      category = filter.dataset.category;
      renderDetail();
      detail.querySelector(`[data-category="${CSS.escape(category)}"]`)?.focus({ preventScroll: true });
    }
  });
  window.addEventListener('popstate', () => {
    const id = new URLSearchParams(location.search).get('personaje') || initialPerson;
    if (people.has(id)) selectPerson(id, false);
  });
  renderPeople();
  renderDetail();
})();
