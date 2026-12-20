/* Lector de relatos y de historias procedentes de los expedientes. */
(() => {
  const params = new URLSearchParams(location.search);
  const personId = params.get('personaje');
  const query = params.get('relato');
  const title = document.getElementById('titulo-relato');
  const summary = document.getElementById('resumen-relato');
  const content = document.getElementById('contenido-relato');
  const addParagraph = text => { const p = document.createElement('p'); p.textContent = text; content.append(p); };

  if (personId) {
    const person = (window.VELO_RELATIONS_DATA?.people || []).find(item => item.id === personId);
    if (!person) { title.textContent = 'Personaje no encontrado'; addParagraph('Puedes volver a Relatos para elegir otra historia.'); return; }
    title.textContent = person.name;
    summary.textContent = 'Historias de los expedientes';
    document.title = `Historia de ${person.name} | VELO`;
    const script = document.createElement('script');
    script.src = `../personajes/expedientes/${encodeURIComponent(person.id)}/datos.js`;
    script.onload = () => {
      const history = window.personaje?.historia;
      if (!history || /^\s*(?:desconocid[oa]|sin información)[.\s]*$/i.test(String(history))) {
        addParagraph(`No se conoce información sobre la historia de ${person.name}.`);
      } else String(history).split(/\n\s*\n/).filter(Boolean).forEach(addParagraph);
      const link = document.createElement('a'); link.className = 'editorial-link story-archive-link';
      link.href = `../personajes/expedientes/expediente.html?personaje=${encodeURIComponent(person.id)}`;
      link.textContent = 'Ver expediente ↗'; content.append(link);
    };
    script.onerror = () => { addParagraph('No se ha podido cargar este expediente.'); };
    document.head.append(script);
    return;
  }

  const stories = window.VELO_STORIES || [];
  const story = stories.find(item => item.id === query) || stories.find(item => item.archiveCode === query);
  if (!story) { title.textContent = 'Relato no encontrado'; addParagraph('Puedes volver a Relatos para elegir otra historia.'); return; }
  document.title = `${story.title} | VELO`;
  title.textContent = story.title;
  summary.textContent = story.category;
  if (story.id === 'ain-sof') {
    const audioSection = document.createElement('section'); audioSection.className = 'story-audio';
    const label = document.createElement('h2'); label.textContent = 'Escuchar Ain Sof';
    const audio = document.createElement('audio'); audio.controls = true; audio.preload = 'none';
    audio.src = '../audio/archivo/ain-sof.mp3';
    audioSection.append(label, audio); content.append(audioSection);
  }
  if (story.columns?.length) {
    const columns = document.createElement('div'); columns.className = 'story-columns';
    story.columns.forEach(column => {
      const section = document.createElement('section'); section.className = 'story-column';
      const heading = document.createElement('h2'); heading.textContent = column.title; section.append(heading);
      column.paragraphs.forEach(text => { const p = document.createElement('p'); p.textContent = text; section.append(p); });
      columns.append(section);
    });
    content.append(columns);
  } else if (story.paragraphs?.length) story.paragraphs.forEach(addParagraph);
  if (story.contentHtml) content.insertAdjacentHTML('beforeend', story.contentHtml);
  if (story.mediaHtml) content.insertAdjacentHTML('beforeend', story.mediaHtml);
  if (!story.paragraphs?.length && !story.contentHtml) {
    const record = (window.VELO_ARCHIVE_RECORDS || []).find(item => item.code === story.archiveCode);
    if (record?.contentHtml) content.innerHTML = record.contentHtml;
    else content.textContent = 'Este documento todavía no tiene contenido disponible.';
  }
  if (story.images?.length) {
    const gallery = document.createElement('div'); gallery.className = 'archive-gallery story-images';
    story.images.forEach(item => {
      const figure = document.createElement('figure'); figure.className = 'archive-image';
      const image = document.createElement('img'); image.src = item.src; image.alt = item.alt;
      image.loading = 'lazy'; image.decoding = 'async';
      const caption = document.createElement('figcaption'); caption.textContent = item.alt;
      figure.append(image, caption); gallery.append(figure);
    });
    content.append(gallery);
  }
  if (story.archiveCode) {
    const link = document.createElement('a'); link.className = 'editorial-link story-archive-link';
    link.href = `../archivo/archivo.html?open=${encodeURIComponent(story.archiveCode)}`;
    link.textContent = 'Consultar en el Archivo Central ↗'; content.append(link);
  }
})();
