/* Directorio de relatos y de todas las historias de personajes. */
(() => {
  const list = document.getElementById('relatos-lista');
  const search = document.getElementById('buscar-relatos');
  const empty = document.getElementById('relatos-sin-resultados');
  if (!list) return;
  const stories = [...(window.VELO_STORIES || [])];
  const people = window.VELO_RELATIONS_DATA?.people || [];
  // Las versiones recopiladas permanecen accesibles y cubren estos personajes.
  const characterStories = {
    'carmilla-von-richter':'carmilla', 'oliver-etheon':'oliver',
    'adramalick':'adramalick', 'alara':'alara', 'amara':'amara', 'aster':'aster',
    'darian':'darian', 'elara-vael':'elara', 'eleanor-eynard':'eleanor',
    'garret-cross':'garret', 'hera-orsini':'hera', 'kael-vael':'kael',
    'kassian-vorler':'kassian', 'natasha':'natasha', 'nhara':'nyx',
    'rosaline-valmont':'rosaline', 'selene-valmont':'selene', 'simone-deames':'simone',
    'sylas-cross':'sylas', 'syra-vael':'syra', 'vera':'vera', 'zarek-vael':'zarek'
  };
  const covered = new Set(stories.filter(story => story.category === 'Historias de los expedientes').map(story => characterStories[story.id]).filter(Boolean));
  people.forEach(person => {
    if (!covered.has(person.id)) stories.push({ id: person.id, title: person.id === 'soben' ? 'Soben Aster' : person.name, category: 'Historias de los expedientes', personId: person.id });
  });
  const normalize = value => String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('es');
  const groups = new Map();
  stories.forEach(story => {
    if (!groups.has(story.category)) groups.set(story.category, []);
    groups.get(story.category).push(story);
  });
  groups.forEach((items, category) => {
    if (category === 'Historias de los expedientes') items.sort((a, b) => a.title.localeCompare(b.title, 'es'));
    const group = document.createElement('details'); group.className = 'relatos-group';
    const summary = document.createElement('summary');
    const heading = document.createElement('span'); heading.textContent = category;
    const count = document.createElement('small'); count.textContent = `${items.length} piezas`;
    summary.append(heading, count);
    const grid = document.createElement('div'); grid.className = 'relatos-list';
    items.forEach(story => {
      const link = document.createElement('a'); link.className = 'relato-item';
      link.href = story.personId ? `documento.html?personaje=${encodeURIComponent(story.personId)}` : `documento.html?relato=${encodeURIComponent(story.id)}`;
      link.dataset.search = normalize(`${story.title} ${story.category}`);
      const title = document.createElement('span'); title.textContent = story.title;
      const arrow = document.createElement('span'); arrow.setAttribute('aria-hidden', 'true'); arrow.textContent = '↗';
      link.append(title, arrow); grid.append(link);
    });
    group.append(summary, grid); list.append(group);
  });
  search?.addEventListener('input', () => {
    const query = normalize(search.value.trim()); let shown = 0;
    list.querySelectorAll('.relatos-group').forEach(group => {
      let matches = 0;
      group.querySelectorAll('.relato-item').forEach(item => {
        item.hidden = !item.dataset.search.includes(query);
        if (!item.hidden) { matches++; shown++; }
      });
      group.hidden = matches === 0;
      if (query) group.open = matches > 0;
    });
    empty.hidden = shown > 0;
  });
})();
