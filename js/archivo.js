/* VELO · ARCHIVO CENTRAL */
document.addEventListener("DOMContentLoaded", () => {
  // Los enlaces antiguos a lugares abren su ficha actual en Geografía.
  const params = new URLSearchParams(window.location.search);
  const oldCode = params.get("open") || params.get("q");
  const placeSlug = window.VELO_GEOGRAPHY_RECORDS?.[oldCode?.trim().toUpperCase()];
  if (placeSlug) {
    window.location.replace(`../mundo/geografia/geografia.html?lugar=${encodeURIComponent(placeSlug)}`);
    return;
  }

  const legacyCodes = { "EXP-001": "DOC-006", "REP-001": "DOC-007", "REP-002": "DOC-008", "REP-003": "DOC-009" };
  const resolveLegacy = value => legacyCodes[value?.trim().toUpperCase()] || value;
  const ACCESS_LEVEL = 2;
  const catalog = Array.isArray(window.VELO_ARCHIVE_RECORDS)
    ? window.VELO_ARCHIVE_RECORDS
    : [];
  const list = document.getElementById("archiveList");
  const searchInput = document.getElementById("archiveSearch");
  const filters = [...document.querySelectorAll(".archive-filter")];
  const resultCount = document.getElementById("archiveResultCount");
  const emptyState = document.getElementById("archiveEmpty");
  const modal = document.getElementById("archiveModal");
  const modalClose = document.getElementById("archiveClose");
  const modalCode = document.getElementById("modalCode");
  const modalLevel = document.getElementById("modalLevel");
  const modalCategory = document.getElementById("modalCategory");
  const modalMaterial = document.getElementById("modalMaterial");
  const modalTitle = document.getElementById("archiveModalTitle");
  const modalSummary = document.getElementById("archiveModalSummary");
  const modalAnalysis = document.getElementById("archiveModalAnalysis");
  const editorialSections = document.getElementById("archiveEditorialSections");
  const descriptionSection = document.getElementById("archiveModalDescriptionSection");
  const findingsSection = document.getElementById("archiveModalFindingsSection");
  const modalFindings = document.getElementById("archiveModalFindings");
  const hypothesisSection = document.getElementById("archiveModalHypothesisSection");
  const modalHypothesisText = document.getElementById("archiveModalHypothesisText");
  const relatedSection = document.getElementById("archiveModalRelatedSection");
  const modalRelated = document.getElementById("archiveModalRelated");
  const modalCharacters = document.getElementById("archiveModalCharacters");
  const recordsByCode = new Map(catalog.map((item) => [item.code, item]));
  const modalText = document.getElementById("archiveDocumentText");
  const audioSection = document.getElementById("archiveAudioSection");
  const audioList = document.getElementById("archiveAudioList");
  const modalFooterCode = document.getElementById("modalFooterCode");
  const imageViewer = document.getElementById("archiveImageViewer");
  const viewerImage = document.getElementById("viewerImage");
  const viewerFigure = document.getElementById("viewerFigure");
  const viewerCounter = document.getElementById("viewerCounter");
  const viewerTitle = document.getElementById("viewerTitle");
  const viewerDescription = document.getElementById("viewerDescription");
  const viewerFullImage = document.getElementById("viewerFullImage");
  const viewerClose = document.getElementById("archiveViewerClose");
  const viewerPrev = document.getElementById("viewerPrev");
  const viewerNext = document.getElementById("viewerNext");

  const initialQuery = resolveLegacy(new URLSearchParams(window.location.search).get("q"));
  const requestedRecordCode = resolveLegacy(new URLSearchParams(window.location.search).get("open"));
  if (initialQuery && searchInput) searchInput.value = initialQuery;
  let currentFilter = "all";
  let currentGroup = null;
  let currentRoute = null;
  const archiveCatalog = document.getElementById("archiveCatalog");
  const indexTitle = document.getElementById("archiveIndexTitle");
  const resetScope = document.getElementById("archiveResetScope");
  const groups = {
    investigaciones: { title: "Informes e investigaciones", types: ["informe"] },
    objetos: { title: "Objetos y anomalías", types: ["objeto"] },
    mapas: { title: "Mapas y planos", types: ["mapa"] },
    invitaciones: { title: "Invitaciones", types: ["invitacion"] },
    textos: { title: "Textos", types: ["texto"] },
    enemigos: { title: "Enemigos", types: ["enemigo"] }
  };
  const routes = {
    autopsias: { title: "Dos informes, una investigación", codes: ["DOC-001", "DOC-002"] },
    misiones: { title: "Registros de misión", codes: ["DOC-003", "DOC-004", "DOC-005"] }
  };
  if (archiveCatalog && (initialQuery || requestedRecordCode)) archiveCatalog.open = true;
  let activeRecord = null;
  let returnFocus = null;
  let galleryImages = [];
  let currentImage = 0;

  const roman = (n) => ({ 1: "I", 2: "II", 3: "III" })[n] || String(n);
  const pad = (n) => String(n).padStart(2, "0");
  const escapeHtml = (value) =>
    String(value ?? "").replace(
      /[&<>"']/g,
      (char) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[char],
    );

  const normalizeSearch = (value) => String(value || "").toLocaleLowerCase("es").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const cardTeasers = {
    autopsia: "Un informe forense conservado entre los registros de Lunaterra.", informe: "Una operación documentada por quienes estuvieron allí.",
    reporte: "Un registro escrito para dejar constancia de lo sucedido.", expediente: "Un documento que guarda información sobre una de las historias del Velo.",
    objeto: "Una pieza vinculada a las historias de Lunaterra.", mapa: "Un registro visual que invita a seguir otras pistas.",
    texto: "Un escrito conservado en el Archivo Central.", carta: "Unas palabras que han permanecido entre los documentos.",
    invitacion: "Una invitación a un momento que forma parte de VELO.", casa: "Un espacio relacionado con quienes habitan Lunaterra.",
    instalacion: "Una estancia vinculada a las instalaciones de Bastión.", enemigo: "Un encuentro registrado entre las páginas del archivo."
  };
  const cardTitles = {};
  // Pistas breves: invitan a abrir el documento sin revelar su contenido.
  const specificTeasers = {
    "DOC-001": "Un informe forense abre preguntas sobre una muerte en Lunaterra.",
    "DOC-002": "Un segundo informe conserva indicios que merecen compararse.",
    "DOC-003": "Una operación dejó constancia de un lugar difícil de comprender.",
    "DOC-004": "Una investigación en las inmediaciones de una universidad.",
    "DOC-005": "Un antiguo psiquiátrico aparece en los registros de una misión.",
    "OBJ-001": "Una pieza personal que guarda una historia todavía más grande.",
    "OBJ-002": "Una joya oscura vinculada a Syra Vael.",
    "OBJ-003": "Un colgante relacionado con la historia de la familia Vael.",
    "OBJ-004": "Un diario que guarda algo más que apuntes cotidianos.",
    "OBJ-005": "Un pequeño recipiente que forma parte de los objetos de Hera.",
    "OBJ-006": "Una pieza cuya historia atraviesa varias vidas.",
    "OBJ-007": "Un comunicador creado para alcanzar lugares lejanos.",
    "OBJ-008": "Un pequeño dispositivo para mantenerse localizable.",
    "OBJ-009": "Un libro que forma parte de los objetos de Bella.",
    "OBJ-010": "Una prenda que conserva el recuerdo de Selene.",
    "OBJ-011": "Una sustancia verdosa aparece en varios registros.",
    "MAP-001": "Una interfaz cartográfica relacionada con Zarek.",
    "MAP-002": "Un plano para explorar las dependencias de un antiguo psiquiátrico.",
    "MAP-003": "Una representación asociada a una operación de Bastión.",
    "MAP-004": "Un registro visual de un lugar oculto en el Velo.",
    "DOC-006": "Un documento confidencial conservado entre los archivos de Origen.",
    "TEX-001": "Un volumen de apuntes y fórmulas de alquimia.",
    "TEX-002": "Una nota dirigida a quienes custodian unas llaves.",
    "DOC-009": "Una misión busca descubrir al topo infiltrado en Bastión."
  };

  function renderRecords() {
    if (!list) return;
    const fragment = document.createDocumentFragment();
    // Los textos personales y narrativos se consultan ahora desde Relato.
    // Se mantienen en el catálogo para conservar los enlaces antiguos y cruzados.
    const relatos = new Set(window.VELO_STORY_CODES || []);
    catalog.forEach((record, index) => {
      if (relatos.has(record.code)) return;
      const article = document.createElement("article");
      article.className = "archive-record";
      article.dataset.type = record.type || "otros";
      article.dataset.access = String(record.accessLevel || 1);
      article.dataset.pending = String(Boolean(record.pending));
      article.dataset.code = record.code || "";
      const searchable = [
        record.code,
        record.category,
        record.title,
        record.summary,
        record.keywords,
        ...(Array.isArray(record.findings) ? record.findings : []),
        record.hypothesis,
        ...(record.editorialSections || []).flatMap(section => [section.title, ...section.lines]),
        ...(Array.isArray(record.relatedRecords)
          ? record.relatedRecords.flatMap((link) => [link.code, link.note])
          : []),
        ...(Array.isArray(record.characterRefs)
          ? record.characterRefs.map((character) => character.name)
          : []),
        textFromHtml(record.contentHtml),
      ]
        .join(" ")
        .toLocaleLowerCase("es");
      article.dataset.search = normalizeSearch(searchable);
      article.innerHTML = `
                <div class="archive-record-top">
                    <span class="archive-code">${escapeHtml(record.code || "SIN CÓDIGO")}</span>
                    <span class="archive-level">ACCESO ${roman(Number(record.accessLevel) || 1)}</span>
                </div>
                <div class="archive-record-content">
                    <div class="archive-record-info">
                        <div class="archive-record-category">${escapeHtml(record.category || "OTROS")}</div>
                        <h3>${escapeHtml(cardTitles[record.code] || record.title || "Expediente sin título")}</h3>
                        <p>${escapeHtml(specificTeasers[record.code] || cardTeasers[record.type] || "Un registro conservado en el Archivo Central.")}</p>
                    </div>
                    <div class="archive-record-footer">
                        <span class="archive-material">${escapeHtml(record.material || "REGISTRO DOCUMENTAL")}</span>
                        <button type="button" class="open-record" aria-label="Consultar ${escapeHtml(record.title || record.code)}">Consultar <span aria-hidden="true">→</span></button>
                    </div>
                </div>`;
      article.dataset.recordIndex = String(index);
      fragment.append(article);
    });
    list.replaceChildren(fragment);
  }

  function textFromHtml(markup) {
    const holder = document.createElement("div");
    holder.innerHTML = markup || "";
    return holder.textContent || "";
  }

  function filterRecords() {
    const query = normalizeSearch((searchInput?.value || "").trim());
    let visible = 0;
    list?.querySelectorAll(".archive-record").forEach((card) => {
      const show =
        (currentFilter === "all" || card.dataset.type === currentFilter) &&
        (!currentGroup || groups[currentGroup]?.types.includes(card.dataset.type)) &&
        (!currentRoute || routes[currentRoute]?.codes.includes(card.dataset.code)) &&
        (!query || (card.dataset.search || "").includes(query));
      card.classList.toggle("is-hidden", !show);
      visible += show ? 1 : 0;
    });
    if (resultCount)
      resultCount.textContent = `${pad(visible)} ${visible === 1 ? "REGISTRO" : "REGISTROS"}`;
    if (emptyState) emptyState.hidden = visible !== 0;
  }

  filters.forEach((button) =>
    button.addEventListener("click", () => {
      currentFilter = button.dataset.filter || "all";
      currentGroup = null;
      currentRoute = null;
      if (indexTitle) indexTitle.textContent = currentFilter === "all" ? "Todos los registros" : button.textContent.trim();
      if (resetScope) resetScope.hidden = currentFilter === "all";
      const filterLabel = document.getElementById("archiveFilterLabel");
      const filterMenu = document.getElementById("archiveFilterMenu");
      if (filterLabel) filterLabel.textContent = button.textContent.trim();
      if (filterMenu) filterMenu.open = false;
      filters.forEach((filter) => {
        const active = filter === button;
        filter.classList.toggle("active", active);
        filter.setAttribute("aria-pressed", String(active));
      });
      filterRecords();
    }),
  );
  searchInput?.addEventListener("input", filterRecords);

  function showCollection({ group = null, route = null }) {
    currentGroup = group; currentRoute = route; currentFilter = "all";
    if (searchInput) searchInput.value = "";
    filters.forEach(button => { const active = button.dataset.filter === "all"; button.classList.toggle("active", active); button.setAttribute("aria-pressed", String(active)); });
    const label = document.getElementById("archiveFilterLabel"); if (label) label.textContent = "Todos";
    if (indexTitle) indexTitle.textContent = group ? groups[group].title : route ? routes[route].title : "Todos los registros";
    if (archiveCatalog) archiveCatalog.open = true;
    if (resetScope) resetScope.hidden = !group && !route;
    filterRecords();
    archiveCatalog?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  }
  resetScope?.addEventListener("click", () => showCollection({}));
  document.querySelectorAll("[data-archive-group]").forEach(button => {
    button.addEventListener("click", () => { const group = button.dataset.archiveGroup; if (groups[group]) showCollection({ group }); });
  });
  document.querySelectorAll("[data-archive-route]").forEach(button => {
    button.addEventListener("click", () => { const route = button.dataset.archiveRoute; if (routes[route]) showCollection({ route }); });
  });
  // Tres propuestas distintas a partir de los registros visibles del Archivo.
  function renderRandomFeatures() {
    const slots = [...document.querySelectorAll("[data-feature-slot]")];
    const stories = new Set(window.VELO_STORY_CODES || []);
    const available = catalog.filter(record => !stories.has(record.code) && record.media?.length && Number(record.accessLevel || 1) <= ACCESS_LEVEL);
    const documentTypes = new Set(["informe", "autopsia", "reporte", "texto", "carta", "invitacion", "expediente"]);
    let previous = {};
    try { previous = JSON.parse(sessionStorage.getItem("velo-archivo-destacados") || "{}"); } catch { /* La selección sigue funcionando si el navegador bloquea el almacenamiento. */ }
    const selected = new Set();
    const next = {};
    slots.forEach(button => {
      const slot = button.dataset.featureSlot;
      let pool = available.filter(record => !selected.has(record.code) && (slot === "objeto" ? record.type === "objeto" : slot === "documento" ? documentTypes.has(record.type) : true));
      if (pool.length > 1 && previous[slot]) {
        const different = pool.filter(record => record.code !== previous[slot]);
        if (different.length) pool = different;
      }
      const record = pool[Math.floor(Math.random() * pool.length)];
      if (!record) { button.hidden = true; return; }
      selected.add(record.code); next[slot] = record.code;
      button.dataset.featureCode = record.code;
      button.disabled = false;
      const image = record.media?.[0]?.src
        ? `<img src="${escapeHtml(record.media[0].src)}" alt="" loading="lazy" decoding="async">` : "";
      const label = slot === "objeto" ? "Un objeto" : slot === "documento" ? "Un documento" : "Una sorpresa";
      const title = cardTitles[record.code] || record.title || "Registro del archivo";
      const teaser = specificTeasers[record.code] || cardTeasers[record.type] || "Un registro conservado en el Archivo Central.";
      button.innerHTML = `${image}<span class="archive-feature-shade"></span><span class="archive-feature-copy"><small>${escapeHtml(label)}</small><strong>${escapeHtml(title)}</strong><span>${escapeHtml(teaser)}</span><b>Consultar registro →</b></span>`;
      button.addEventListener("click", () => openRecord(record, button));
    });
    try { sessionStorage.setItem("velo-archivo-destacados", JSON.stringify(next)); } catch { /* También se puede explorar sin almacenamiento. */ }
  }
  renderRandomFeatures();
  const filterMenu = document.getElementById("archiveFilterMenu");
  document.addEventListener("click", (event) => {
    if (filterMenu?.open && !filterMenu.contains(event.target)) filterMenu.open = false;
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && filterMenu?.open) {
      filterMenu.open = false;
      filterMenu.querySelector("summary")?.focus();
    }
  });

  // Enlaces discretos dentro del texto, sin modificar los datos originales.
  const knownPeople = window.VELO_RELATIONS_DATA?.people || [];
  const inlineTargets = new Map();
  const addTarget = (name, href) => { if (name && name.length > 3 && !inlineTargets.has(name.toLocaleLowerCase("es"))) inlineTargets.set(name.toLocaleLowerCase("es"), { name, href }); };
  knownPeople.forEach(person => {
    const href = `../personajes/expedientes/expediente.html?personaje=${encodeURIComponent(person.id)}`;
    addTarget(person.name, href);
    addTarget(person.name.split(" ")[0], href);
    if (person.alias && person.alias.length > 3) addTarget(person.alias, href);
  });
  [["Hera Orsini", "hera"], ["Samantha Hutson", "samantha"], ["Soben Aster", "soben"], ["Elias Rivas", "elias"], ["Jarez", "yareth"]].forEach(([name, id]) => addTarget(name, `../personajes/expedientes/expediente.html?personaje=${id}`));
  [["Bastión", "bastion/bastion.html"], ["Origen", "origen/origen.html"], ["SOMA", "soma/soma.html"], ["REAH", "reah/reah.html"]].forEach(([name, path]) => addTarget(name, `../organizaciones/${path}`));
  const escapedNames = [...inlineTargets.values()].map(item => item.name).sort((a, b) => b.length - a.length).map(name => name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const inlinePattern = new RegExp(`(?<![\\p{L}\\p{N}])(?:[A-Z]{3}-\\d{3}|${escapedNames.join("|")})(?![\\p{L}\\p{N}])`, "giu");
  function appendLinkedText(element, value) {
    const text = String(value || ""); let position = 0;
    for (const match of text.matchAll(inlinePattern)) {
      element.append(document.createTextNode(text.slice(position, match.index)));
      const token = match[0]; const code = token.toUpperCase();
      const geographicSlug = window.VELO_GEOGRAPHY_RECORDS?.[code];
      const target = inlineTargets.get(token.toLocaleLowerCase("es"));
      const href = recordsByCode.has(code) ? `archivo.html?open=${encodeURIComponent(code)}` : geographicSlug ? `../mundo/geografia/geografia.html?lugar=${encodeURIComponent(geographicSlug)}` : target?.href;
      if (href) { const link = document.createElement("a"); link.href = href; link.className = "archive-inline-link"; link.textContent = token; element.append(link); }
      else element.append(document.createTextNode(token));
      position = match.index + token.length;
    }
    element.append(document.createTextNode(text.slice(position)));
  }
  function renderEditorialSections(record) {
    editorialSections?.replaceChildren();
    if (!editorialSections) return;
    (record.editorialSections || []).forEach(section => {
      const details = document.createElement("details"); details.className = "archive-editorial-section";
      if (["Hallazgos", "Objetivos de la misión"].includes(section.title)) details.open = true;
      const summary = document.createElement("summary"); summary.textContent = section.title; details.append(summary);
      const content = document.createElement("div"); content.className = "archive-editorial-content";
      section.lines.forEach(line => { const p = document.createElement("p"); appendLinkedText(p, line); content.append(p); });
      details.append(content); editorialSections.append(details);
    });
  }

  function openRecord(record, trigger) {
    if (!modal || !record) return;
    audioList?.querySelectorAll("audio").forEach(audio => audio.pause());
    audioList?.replaceChildren();
    const recordings = record.code === "DOC-010" ? [
      { title: "Grabación: Camello", src: "../audio/archivo/camello.mp3" },
      { title: "Grabación: Jarez", src: "../audio/archivo/jarez.mp3" }
    ] : [];
    if (audioSection) audioSection.hidden = recordings.length === 0;
    recordings.forEach(recording => {
      const container = document.createElement("div"); container.className = "archive-audio-item";
      const title = document.createElement("p"); title.textContent = recording.title;
      const audio = document.createElement("audio"); audio.controls = true; audio.preload = "none"; audio.src = recording.src;
      container.append(title, audio); audioList?.append(container);
    });
    activeRecord = record;
    returnFocus = trigger || document.activeElement;
    const restricted = Number(record.accessLevel || 1) > ACCESS_LEVEL;
    modalCode.textContent = record.code || "SIN CÓDIGO";
    modalLevel.textContent = `ACCESO ${roman(Number(record.accessLevel) || 1)}`;
    modalCategory.textContent = record.category || "OTROS";
    modalMaterial.textContent = restricted
      ? "ACCESO RESTRINGIDO"
      : record.material || "REGISTRO DOCUMENTAL";
    modalTitle.textContent = record.title || "Expediente";
    const summary = (record.summary || "").trim();
    modalSummary.replaceChildren();
    appendLinkedText(modalSummary, summary);
    renderEditorialSections(record);
    descriptionSection.hidden = !summary;
    const findings = Array.isArray(record.findings) ? record.findings : [];
    const hypothesis = (record.hypothesis || "").trim();
    const relatedRecords = Array.isArray(record.relatedRecords)
      ? record.relatedRecords
      : [];

    modalFindings.replaceChildren(
      ...findings.map((finding) => {
        const item = document.createElement("li");
        appendLinkedText(item, finding);
        return item;
      }),
    );
    findingsSection.hidden = findings.length === 0;
    modalHypothesisText.replaceChildren();
    appendLinkedText(modalHypothesisText, hypothesis);
    hypothesisSection.hidden = !hypothesis;
    modalRelated.replaceChildren(
      ...relatedRecords
        .filter((link) => recordsByCode.has(link.code))
        .map((link) => {
          const target = recordsByCode.get(link.code);
          const button = document.createElement("button");
          button.type = "button";
          button.className = "archive-related-link";
          button.dataset.relatedCode = target.code;
          const title = document.createElement("span");
          title.textContent = `${target.code} · ${target.title}`;
          const note = document.createElement("small");
          note.textContent = link.note || "Abrir expediente relacionado";
          button.append(title, note);
          return button;
        }),
    );
    relatedRecords.forEach((related) => {
      const slug = window.VELO_GEOGRAPHY_RECORDS?.[related.code];
      if (!slug) return;
      const link = document.createElement("a");
      link.className = "archive-related-link";
      link.href = `../mundo/geografia/geografia.html?lugar=${encodeURIComponent(slug)}`;
      link.textContent = related.note || "Ver lugar en Geografía";
      modalRelated.append(link);
    });
    const characterRefs = (Array.isArray(record.characterRefs)
      ? record.characterRefs
      : []
    ).filter((character) => character.id && character.name);
    modalCharacters.replaceChildren();
    if (characterRefs.length) {
      const heading = document.createElement("h4");
      heading.textContent = "Personajes citados";
      modalCharacters.append(heading);
      characterRefs.forEach((character) => {
        const link = document.createElement("a");
        link.className = "archive-character-link";
        link.href = `../personajes/expedientes/expediente.html?personaje=${encodeURIComponent(character.id)}`;
        link.textContent = `${character.name} ↗`;
        modalCharacters.append(link);
      });
    }
    relatedSection.hidden =
      modalRelated.childElementCount === 0 && modalCharacters.childElementCount === 0;
    modalAnalysis.hidden =
      !summary &&
      !(record.editorialSections || []).length &&
      findings.length === 0 &&
      !hypothesis &&
      modalRelated.childElementCount === 0 &&
      modalCharacters.childElementCount === 0;
    modalFooterCode.textContent = record.code || "AC-01";
    if (restricted) {
      modalText.innerHTML = `<div class="restricted-warning"><span>ACCESO DENEGADO</span><p>Este expediente requiere un nivel de autorización superior al disponible.</p><strong>NIVEL REQUERIDO: ${escapeHtml(modalLevel.textContent)}</strong></div>`;
    } else {
      modalText.innerHTML =
        record.contentHtml ||
        '<p class="archive-empty-text">Este expediente no contiene información digitalizada actualmente.</p>';
      if (!modalText.textContent.trim() && !modalText.querySelector("img[src]")) {
        modalText.innerHTML = '<p class="archive-empty-text">La imagen de este registro todavía no está disponible.</p>';
      }
      modalText.querySelectorAll(".archive-image").forEach((figure, index) => {
        figure.tabIndex = 0;
        figure.setAttribute("role", "button");
        figure.setAttribute(
          "aria-label",
          `Ampliar imagen ${index + 1} de ${record.title || record.code}`,
        );
      });
    }
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("archive-modal-open");
    modalClose?.focus();
  }

  function closeRecord() {
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("archive-modal-open");
    modalText.replaceChildren();
    audioList?.querySelectorAll("audio").forEach(audio => audio.pause());
    audioList?.replaceChildren();
    activeRecord = null;
    returnFocus?.focus?.();
  }

  list?.addEventListener("click", (event) => {
    const button = event.target.closest(".open-record");
    if (!button) return;
    const card = button.closest(".archive-record");
    const record = catalog[Number(card?.dataset.recordIndex)];
    openRecord(record, button);
  });
  modalRelated?.addEventListener("click", (event) => {
    const button = event.target.closest(".archive-related-link");
    if (!button) return;
    const related = recordsByCode.get(button.dataset.relatedCode);
    if (related) openRecord(related, returnFocus);
  });
  modalClose?.addEventListener("click", closeRecord);
  modal?.addEventListener("click", (event) => {
    if (event.target === modal) closeRecord();
  });

  function openViewer(figure) {
    if (!imageViewer) return;
    galleryImages = [...modalText.querySelectorAll(".archive-image")];
    currentImage = galleryImages.indexOf(figure);
    if (currentImage < 0) return;
    updateViewer();
    imageViewer.classList.add("is-open");
    imageViewer.setAttribute("aria-hidden", "false");
    document.body.classList.add("archive-viewer-open");
    viewerClose?.focus();
  }
  modalText?.addEventListener("click", (event) => {
    const figure = event.target.closest(".archive-image");
    if (figure) openViewer(figure);
  });
  modalText?.addEventListener("keydown", (event) => {
    const figure = event.target.closest(".archive-image");
    if (figure && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      openViewer(figure);
    }
  });

  function updateViewer() {
    const figure = galleryImages[currentImage];
    const image = figure?.querySelector("img");
    if (!image || !viewerImage) return;
    viewerImage.src = image.currentSrc || image.src;
    if (viewerFullImage) viewerFullImage.href = viewerImage.src;
    viewerImage.alt = image.alt || "";
    viewerFigure.textContent = `FIGURA ${pad(currentImage + 1)}`;
    viewerCounter.textContent = `${pad(currentImage + 1)} / ${pad(galleryImages.length)}`;
    viewerTitle.textContent =
      figure.dataset.title ||
      image.alt ||
      activeRecord?.title ||
      "Registro fotográfico";
    viewerDescription.textContent =
      figure.dataset.description ||
      figure.querySelector("figcaption")?.textContent.trim() ||
      "";
    if (viewerPrev) viewerPrev.disabled = currentImage === 0;
    if (viewerNext)
      viewerNext.disabled = currentImage >= galleryImages.length - 1;
  }
  function closeViewer() {
    if (!imageViewer) return;
    imageViewer.classList.remove("is-open");
    imageViewer.setAttribute("aria-hidden", "true");
    document.body.classList.remove("archive-viewer-open");
    if (viewerImage) viewerImage.src = "";
    galleryImages[currentImage]?.focus?.();
  }
  viewerClose?.addEventListener("click", closeViewer);
  viewerPrev?.addEventListener("click", () => {
    if (currentImage > 0) {
      currentImage--;
      updateViewer();
    }
  });
  viewerNext?.addEventListener("click", () => {
    if (currentImage < galleryImages.length - 1) {
      currentImage++;
      updateViewer();
    }
  });
  imageViewer?.addEventListener("click", (event) => {
    if (event.target === imageViewer) closeViewer();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (imageViewer?.classList.contains("is-open")) closeViewer();
    else if (modal?.classList.contains("is-open")) closeRecord();
  });

  renderRecords();
  filterRecords();
  if (requestedRecordCode) {
    const requestedRecord = recordsByCode.get(requestedRecordCode);
    const recordIndex = catalog.indexOf(requestedRecord);
    const trigger = list?.querySelector(`[data-record-index="${recordIndex}"] .open-record`);
    if (requestedRecord) openRecord(requestedRecord, trigger);
  }
});
