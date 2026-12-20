/* VELO · Renderizador común de expedientes */
(() => {
    const params = new URLSearchParams(window.location.search);
    const personajeId = params.get("personaje");

    if (!personajeId) {
        console.error("VELO: No se ha indicado ningún personaje.");
        return;
    }

    const script = document.createElement("script");
    script.src = `./${personajeId}/datos.js`;
    script.onload = init;
    script.onerror = () => {
        console.error(`VELO: No se ha podido cargar el expediente de "${personajeId}".`);
        const name = document.getElementById("characterName");
        if (name) name.textContent = "REGISTRO NO ENCONTRADO";
    };
    document.head.appendChild(script);

    function getData() {
        return window.personaje || {};
    }

    function value(key, fallback = "Desconocido") {
        const data = getData();
        const val = data[key];
        if (val === undefined || val === null || String(val).trim() === "") return fallback;
        let text = Array.isArray(val) ? val.join(" · ") : String(val).trim();
        if (key === "familia") text = text.replace(/([^;:]+):\s*(Padre|Madre)(?=\s*[;.]|\s*$)/gi, (_, name, role) => `${role}: ${name.trim()}`);
        if (key === "prodigio" && /^(?:no[\s-]*prod[ií]g(?:i)?o|no pertenece)[.\s]*$/i.test(text)) return "No prodigio";
        if (["departamento", "linaje", "cargo"].includes(key) && /^no (?:pertenece|presenta|tiene)[.\s]*$/i.test(text)) return "No pertenece";
        return text;
    }

    function set(id, key, fallback = "Desconocido") {
        const el = document.getElementById(id);
        if (el) el.textContent = value(key, fallback);
    }

    function createField(label, key) {
        const field = document.createElement("div");
        field.className = "identity-field";

        const labelEl = document.createElement("span");
        labelEl.textContent = label;

        const valueEl = document.createElement("strong");
        valueEl.textContent = value(key);

        field.append(labelEl, valueEl);
        return field;
    }
    function renderIdentity() {
        const grid = document.getElementById("identityGrid");
        if (!grid) return;

        const fields = [
            ["ALIAS", "alias"],
            ["EDAD", "edad"],
            ["LUGAR DE NACIMIENTO", "lugarDeNacimiento"],
            ["ALTURA", "altura"],
            ["FAMILIA", "familia"],
            ["LINAJE", "linaje"],
            ["PODER", "poder"],
            ["PRODIGIO", "prodigio"],
            ["DEPARTAMENTO", "departamento"],
            ["CARGO", "cargo"],
            ["OCUPACIÓN", "trabajo"]
        ];

        const more = document.getElementById("additionalData");
        const featured = new Set(["alias", "linaje", "poder", "afiliacion"]);
        fields.splice(1, 0, ["AFILIACIÓN", "afiliacion"]);
        fields.forEach(([label, key]) => {
            (featured.has(key) ? grid : more).appendChild(createField(label, key));
        });
    }

    function renderRelations() {
        const container = document.getElementById("relations");
        if (!container) return;
        const raw = getData().relaciones;
        const text = Array.isArray(raw) ? raw.join("; ") : String(raw || "");
        const people = window.VELO_RELATIONS_DATA?.people || [];
        const links = (window.VELO_RELATIONS_DATA?.relationships || []).filter(link => link.a === personajeId || link.b === personajeId);
        const normalize = value => String(value || "").toLocaleLowerCase("es").normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
        const present = new Set();
        if (text.trim() && !/^desconocid[oa]s?[.\s]*$/i.test(text.trim())) {
            const parts = text.split(/;\s*|\.\s+(?=[A-ZÁÉÍÓÚÑ][^:.;\n]{0,60}:\s*)/u).map(part => part.trim()).filter(Boolean);
            parts.forEach(part => {
                const item = document.createElement("p");
                item.className = "relation-entry";
                const match = part.match(/^([^:]+):\s*([\s\S]*)$/);
                if (!match) { item.textContent = part; container.append(item); return; }
                const name = match[1].trim();
                const person = people.find(candidate => [candidate.name, candidate.alias, candidate.id, candidate.name.split(" ")[0]].filter(Boolean).some(value => normalize(value) === normalize(name)));
                if (person) {
                    present.add(person.id);
                    const link = document.createElement("a");
                    link.href = "expediente.html?personaje=" + encodeURIComponent(person.id);
                    link.textContent = name.split(/\s+/)[0];
                    item.append(link, document.createTextNode(": " + (match[2].trim() || "Pendiente")));
                } else item.textContent = name.split(/\s+/)[0] + ": " + (match[2].trim() || "Pendiente");
                container.append(item);
            });
        }
        // Completar con el registro común sin sobrescribir los detalles de cada expediente.
        links.forEach(relation => {
            const otherId = relation.a === personajeId ? relation.b : relation.a;
            const person = people.find(candidate => candidate.id === otherId);
            if (!person || present.has(otherId)) return;
            const item = document.createElement("p");
            item.className = "relation-entry";
            const link = document.createElement("a");
            link.href = "expediente.html?personaje=" + encodeURIComponent(person.id);
            link.textContent = person.alias === "Hera" ? "Hera" : person.alias === "Nyx" ? "Nyx" : person.name.split(/\s+/)[0];
            item.append(link, document.createTextNode(": " + (relation.type || "Pendiente")));
            container.append(item);
            present.add(otherId);
        });
        const relationCount = container.querySelectorAll(".relation-entry").length;
        container.style.setProperty("--relation-rows-two", Math.ceil(relationCount / 2));
        container.style.setProperty("--relation-rows-three", Math.ceil(relationCount / 3));
        if (!container.childNodes.length) container.innerHTML = '<span class="file-unknown">No constan relaciones registradas.</span>';
    }

    function renderQuotes() {
        const container = document.getElementById("quotes");
        if (!container) return;

        const quotes = getData().frasesCelebres;

        if (!quotes || String(quotes).trim() === "") {
            container.innerHTML = '<span class="file-unknown">No constan declaraciones registradas.</span>';
            return;
        }

        const list = Array.isArray(quotes) ? quotes : [quotes];

        list.forEach(quote => {
            const block = document.createElement("blockquote");
            block.textContent = `“${quote}”`;
            container.appendChild(block);
        });
    }

    function renderHistory() {
        const container = document.getElementById("history");
        if (!container) return;

        const addStoryButton = () => {
            const button = document.createElement("button");
            button.type = "button";
            button.className = "story-reading-button";
            button.textContent = "Relato";
            button.addEventListener("click", () => {
                window.location.href = "../../relatos/documento.html?personaje=" + encodeURIComponent(personajeId);
            });
            container.appendChild(button);
        };

        const history = getData().historia;

        if (!history || /^\s*(?:desconocid[oa]|sin información)[.\s]*$/i.test(String(history))) {
            const message = document.createElement("p");
            message.textContent = `No se conoce información sobre la historia de ${value("nombre", "este personaje")}.`;
            container.appendChild(message);
            addStoryButton();
            return;
        }

        const paragraphs = String(history).split(/\n\s*\n/).filter(Boolean);
        const longStory = String(history).length > 1600 || paragraphs.length > 6;
        const previewCount = longStory ? Math.min(2, paragraphs.length - 1) : paragraphs.length;
        const addParagraph = (parent, paragraph) => {
            const p = document.createElement("p");
            p.textContent = paragraph;
            parent.appendChild(p);
        };
        paragraphs.slice(0, previewCount).forEach(paragraph => addParagraph(container, paragraph));
        if (longStory) {
            const details = document.createElement("details");
            details.className = "story-reader";
            const summary = document.createElement("summary");
            summary.textContent = "Continuar leyendo la historia";
            const text = document.createElement("div");
            text.className = "story-reader-content";
            text.tabIndex = 0;
            text.setAttribute("role", "region");
            text.setAttribute("aria-label", "Continuación de la historia");
            paragraphs.slice(previewCount).forEach(paragraph => addParagraph(text, paragraph));
            details.append(summary, text);
            container.appendChild(details);
        }
        addStoryButton();
    }

    function renderGallery() {
        const container = document.getElementById("personalAlbum");
        if (!container) return;

        // El retrato principal y hasta cuatro fotos suman un máximo de cinco.
        const gallery = Array.isArray(getData().galeria) ? getData().galeria.slice(0, 4) : [];

        if (!gallery.length) {
            container.closest(".visual-records").hidden = true;
            document.querySelector('.dossier-quicklinks a[href="#material-visual"]')?.remove();
            return;
        }

        gallery.forEach((src, index) => {
            const figure = document.createElement("figure");
            figure.className = "record-photo";

            const img = document.createElement("img");
            img.src = `./${personajeId}/${src}`;
            img.alt = `${getData().nombre || "Individuo"} · registro visual ${index + 1}`;
            img.loading = "lazy";
            img.decoding = "async";
            img.tabIndex = 0;
            img.setAttribute("role", "button");
            img.setAttribute("aria-label", `Ampliar imagen de ${getData().nombre || "este personaje"}, ${index + 1}`);

            const caption = document.createElement("figcaption");
            caption.textContent = `REGISTRO VISUAL ${String(index + 1).padStart(2, "0")}`;


            img.addEventListener("error", () => {
                figure.remove();
                if (!container.childElementCount) {
                    container.closest(".visual-records").hidden = true;
                    document.querySelector('.dossier-quicklinks a[href="#material-visual"]')?.remove();
                }
            }, { once: true });

            figure.append(img, caption);
            container.appendChild(figure);
        });
    }

    document.addEventListener("keydown", event => {
        if (event.key !== "Escape") return;
        const closeButton = document.querySelector(".document-modal.is-open .document-modal-close");
        closeButton?.click();
    });

    function renderDocuments() {
        const container = document.getElementById("characterDocuments");
        if (!container) return;

        // Las plantillas vacías no representan documentos reales.
        const documents = (Array.isArray(getData().documentos) ? getData().documentos : [])
            .filter(doc => doc && [doc.nombre, doc.tipo, doc.fecha, doc.descripcion, doc.contenido]
                .some(field => String(field || "").trim()));

        if (!documents.length) {
            container.innerHTML = '<span class="file-unknown">No consta documentación adicional asociada a este expediente.</span>';
            return;
        }

        documents.forEach((doc, index) => {
            const article = document.createElement("article");
            article.className = "document-record";

            const number = document.createElement("span");
            number.className = "document-number";
            number.textContent = doc.numero || String(index + 1).padStart(2, "0");

            const content = document.createElement("div");
            content.className = "document-content";

            const title = document.createElement("h3");
            title.textContent = doc.nombre || "Documento sin identificar";

            const meta = document.createElement("p");
            meta.className = "document-meta";
            meta.textContent = [
                doc.tipo || "TIPO DESCONOCIDO",
                doc.fecha || "FECHA DESCONOCIDA"
            ].join(" · ");

            const description = document.createElement("p");
            description.textContent = doc.descripcion || "Sin descripción disponible.";

            const button = document.createElement("button");
            button.type = "button";
            button.className = "document-open";
            button.textContent = "ABRIR DOCUMENTO →";
            button.addEventListener("click", () => openDocument(doc, index));

            content.append(title, meta, description, button);
            article.append(number, content);
            container.appendChild(article);
        });
    }

    function renderConnections() {
        const grid = document.getElementById("connectionGrid");
        const section = document.getElementById("connectionRecords");
        if (!grid || !section) return;

        const data = getData();
        const relationData = window.VELO_RELATIONS_DATA || {};
        const people = relationData.people || {};
        const links = (relationData.relationships || []).filter((link) =>
            link.a === personajeId || link.b === personajeId
        );
        const records = Array.isArray(window.VELO_ARCHIVE_RECORDS)
            ? window.VELO_ARCHIVE_RECORDS.filter((record) =>
                (record.characterRefs || []).some((person) => person.id === personajeId)
            )
            : [];
        const organizationLinks = {
            "bastión": { label: "Bastión", href: "../../organizaciones/bastion/bastion.html" },
            "origen": { label: "Origen", href: "../../organizaciones/origen/origen.html" },
            "soma": { label: "SOMA", href: "../../organizaciones/soma/soma.html" },
            "reah": { label: "REAH", href: "../../organizaciones/reah/reah.html" }
        };
        const affiliation = String(data.afiliacion || "").toLocaleLowerCase("es");
        const organizations = Object.entries(organizationLinks).filter(([key]) => affiliation.includes(key)).map(([, organization]) => organization);
        const makeCard = (label, title, text) => {
            const card = document.createElement("article");
            card.className = "connection-card";
            const tag = document.createElement("span"); tag.textContent = label;
            const heading = document.createElement("h3"); heading.textContent = title;
            const body = document.createElement("p"); body.textContent = text;
            card.append(tag, heading, body);
            return card;
        };

        organizations.forEach((organization) => {
            const card = makeCard("AFILIACIÓN", organization.label, "Consultar registro de la organización vinculada.");
            const link = document.createElement("a");
            link.href = organization.href; link.className = "connection-action"; link.textContent = "Abrir organización →";
            card.append(link); grid.append(card);
        });
        const places = {
            syra: ["Residencia de Syra", "residencia-de-syra"],
            elias: ["Residencia de Elías", "residencia-de-elias"],
            garret: ["Residencia de Garret", "residencia-de-garret"],
            hera: ["Residencia de Hera", "residencia-de-hera"],
            kael: ["Residencia de Kael", "residencia-de-kael"],
            vera: ["Residencia de Vera", "residencia-de-vera"],
            darian: ["Residencia de Darian", "residencia-de-darian"],
            amara: ["Residencia de Amara", "residencia-de-amara"],
            elara: ["Residencia de Elara", "residencia-de-elara"],
            selene: ["Casa de los Valmont", "casa-de-los-valmont"],
            rosaline: ["Casa de los Valmont", "casa-de-los-valmont"]
        };
        if (places[personajeId]) {
            const [label, slug] = places[personajeId];
            const card = makeCard("LUGAR", label, "Un lugar relacionado con su historia en Lunaterra.");
            const link = document.createElement("a");
            link.href = `../../mundo/geografia/geografia.html?lugar=${encodeURIComponent(slug)}`;
            link.className = "connection-action";
            link.textContent = "Conocer el lugar";
            card.append(link); grid.append(card);
        }
        if (links.length) {
            const card = makeCard("VÍNCULOS", "Personas relacionadas", `${links.length} vínculo${links.length === 1 ? "" : "s"} confirmado${links.length === 1 ? "" : "s"} en la red.`);
            const list = document.createElement("div"); list.className = "connection-links";
            links.forEach((link) => {
                const id = link.a === personajeId ? link.b : link.a;
                const person = Array.isArray(people) ? people.find(item => item.id === id) : people[id];
                if (!person) return;
                const anchor = document.createElement("a");
                anchor.href = `./expediente.html?personaje=${encodeURIComponent(id)}`;
                anchor.textContent = person.name;
                anchor.title = link.type || "Vínculo registrado";
                list.append(anchor);
            });
            const all = document.createElement("a"); all.href = `../relaciones/relaciones.html?personaje=${encodeURIComponent(personajeId)}`; all.className = "connection-action"; all.textContent = "Ver red de relaciones →";
            card.append(list, all); grid.append(card);
        }
        if (records.length) {
            const card = makeCard("ARCHIVO CENTRAL", "Documentos citados", `${records.length} documento${records.length === 1 ? "" : "s"} menciona${records.length === 1 ? "" : "n"} este expediente.`);
            const list = document.createElement("div"); list.className = "connection-links";
            records.slice(0, 5).forEach((record) => { const anchor = document.createElement("a"); anchor.href = `../../archivo/archivo.html?q=${encodeURIComponent(record.code)}`; anchor.textContent = `${record.code} · ${record.title}`; list.append(anchor); });
            const all = document.createElement("a"); all.href = `../../archivo/archivo.html?q=${encodeURIComponent(data.nombre || personajeId)}`; all.className = "connection-action"; all.textContent = "Buscar en el Archivo Central →";
            card.append(list, all); grid.append(card);
        }
        if (!grid.childElementCount) section.hidden = true;
    }

    function openDocument(doc, index) {
        let modal = document.getElementById("documentModal");

        if (!modal) {
            modal = document.createElement("div");
            modal.id = "documentModal";
            modal.className = "document-modal";

            modal.innerHTML = `
                <div class="document-modal-backdrop"></div>
                <div class="document-modal-window" role="dialog" aria-modal="true">
                    <button type="button" class="document-modal-close" aria-label="Cerrar documento">×</button>
                    <header class="document-modal-header">
                        <div>
                            <span>VELO · ARCHIVO CENTRAL</span>
                            <strong id="documentModalTitle">DOCUMENTO</strong>
                        </div>
                        <div class="document-modal-classification">
                            <span>CLASIFICACIÓN</span>
                            <strong>RESERVADO</strong>
                        </div>
                    </header>
                    <div class="document-modal-body">
                        <div class="document-modal-meta" id="documentModalMeta"></div>
                        <div class="document-modal-text" id="documentModalText"></div>
                    </div>
                    <footer class="document-modal-footer">
                        <span id="documentModalNumber">DOCUMENTO 01</span>
                        <button type="button" class="document-modal-close-button">CERRAR DOCUMENTO</button>
                    </footer>
                </div>
            `;

            document.body.appendChild(modal);

            const close = () => {
                modal.classList.remove("is-open");
                document.body.classList.remove("modal-open");
            };

            modal.querySelector(".document-modal-close").addEventListener("click", close);
            modal.querySelector(".document-modal-close-button").addEventListener("click", close);
            modal.querySelector(".document-modal-backdrop").addEventListener("click", close);
        }

        modal.querySelector("#documentModalTitle").textContent = doc.nombre || "Documento sin identificar";
        modal.querySelector("#documentModalMeta").textContent = [
            doc.tipo || "TIPO DESCONOCIDO",
            doc.fecha || "FECHA DESCONOCIDA"
        ].join(" · ");
        modal.querySelector("#documentModalText").textContent = doc.contenido || doc.descripcion || "Sin contenido disponible.";
        modal.querySelector("#documentModalNumber").textContent = `DOCUMENTO ${doc.numero || String(index + 1).padStart(2, "0")}`;

        modal.classList.add("is-open");
        document.body.classList.add("modal-open");
    }

    function renderAdditionalData() {
        const container = document.getElementById("additionalData");
        if (!container) return;

        const reserved = new Set([
            "nombre", "alias", "edad", "lugarDeNacimiento", "altura", "familia", "linaje",
            "poder", "prodigio", "departamento", "cargo", "trabajo", "estado", "afiliacion",
            "descripcion", "descripción", "historia", "relaciones", "frasesCelebres",
            "expediente", "clasificacion", "busqueda", "resumenes", "tituloListado",
            "galeria", "documentos"
        ]);

        const extras = Object.entries(getData()).filter(([key, val]) =>
            !reserved.has(key) &&
            val !== undefined &&
            val !== null &&
            String(val).trim() !== ""
        );

        if (!extras.length) return;

        extras.forEach(([key, val]) => {
            const field = document.createElement("div");
            field.className = "identity-field";

            const label = document.createElement("span");
            label.textContent = key.replace(/([A-Z])/g, " $1").replace(/^./, char => char.toUpperCase());

            const content = document.createElement("strong");
            content.textContent = Array.isArray(val) ? val.join(" · ") : String(val);

            field.append(label, content);
            container.appendChild(field);
        });
    }

    function init() {
        const data = getData();

        if (!Object.keys(data).length) {
            console.error(`VELO: "${personajeId}/datos.js" no contiene window.personaje.`);
            return;
        }

        document.title = `${data.nombre || "Personaje"} | VELO`;

        set("recordNumber", "expediente", "REGISTRO");
        set("characterName", "nombre", "Registro desconocido");
        const nature = getData().naturaleza;
        const name = document.getElementById("characterName");
        if (nature && name) {
            const badge = document.createElement("p");
            badge.className = "dossier-nature";
            badge.textContent = nature;
            name.insertAdjacentElement("afterend", badge);
        }
        set("status", "estado");
        renderDossierSequence();

        const photo = document.getElementById("characterPhoto");

        if (photo) {
            // Algunos expedientes usan un nombre distinto para su retrato.
            const aliasRetrato = { eiden: "eliden", nyx: "nhara" };
            const nombreRetrato = aliasRetrato[personajeId] || personajeId;
            photo.src = personajeId === "jonathan" ? "../../imagenes/retratos-ligeros/pendiente.svg" : `../../imagenes/retratos-ligeros/foto_perfil_${nombreRetrato}${["angel", "darian", "eleanor", "lyora", "nyx", "velaria"].includes(personajeId) ? "-rework" : ""}.jpg`;

            photo.alt = data.nombre || "Individuo registrado";

            photo.addEventListener("error", () => {
                photo.style.display = "none";
                photo.parentElement.classList.add("photo-missing");
            }, { once: true });
        }

        const description = document.getElementById("description");

        if (description) {
            description.textContent = data.descripcion || "Desconocido";
        }

        renderIdentity();
        renderRelations();
        renderQuotes();
        renderHistory();
        renderGallery();
        renderConnections();
        renderAdditionalData();
    }

    function renderDossierSequence() {
        const order = [
          [
                    "adorian",
                    "Adorian Valmont"
          ],
          [
                    "adramalick",
                    "Adramalick"
          ],
          [
                    "alara",
                    "Alara de la Fuente"
          ],
          [
                    "alessandro",
                    "Alessandro Orsini"
          ],
          [
                    "amara",
                    "Amara de la Fuente"
          ],
          [
                    "amarok",
                    "Amarok"
          ],
          [
                    "anabella",
                    "Anabella Valmont"
          ],
          [
                    "angel",
                    "Ángel"
          ],
          [
                    "aster",
                    "Aster"
          ],
          [
                    "bella",
                    "Bella Duvall"
          ],
          [
                    "bianca",
                    "Bianca Orsini"
          ],
          [
                    "camile",
                    "Camille Valmont"
          ],
          [
                    "carmilla",
                    "Carmilla Von Richter"
          ],
          [
                    "cassian",
                    "Cassian Valmont"
          ],
          [
                    "charles",
                    "Charles"
          ],
          [
                    "cire",
                    "Cire"
          ],
          [
                    "conchi",
                    "Conchi"
          ],
          [
                    "concho",
                    "Concho"
          ],
          [
                    "darian",
                    "Darian"
          ],
          [
                    "eiden",
                    "Eiden"
          ],
          [
                    "elara",
                    "Elara Vael"
          ],
          [
                    "eleanor",
                    "Eleanor Eynard"
          ],
          [
                    "hera",
                    "Eliana"
          ],
          [
                    "elias",
                    "Elías Rivas"
          ],
          [
                    "erebo",
                    "Erebo"
          ],
          [
                    "erys",
                    "Erys Salazar"
          ],
          [
                    "finalys",
                    "Finalish"
          ],
          [
                    "garret",
                    "Garret Cross"
          ],
          [
                    "gideon",
                    "Gideon Hammer"
          ],
          [
                    "izel",
                    "Izel"
          ],
          [
                    "jassper",
                    "Jassper"
          ],
          [
                    "kael",
                    "Kael Vael"
          ],
          [
                    "kassian",
                    "Kassian Vorler"
          ],
          [
                    "livya",
                    "Livya Vesper"
          ],
          [
                    "lyora",
                    "Liora"
          ],
          [
                    "lysara",
                    "Lysara Voss"
          ],
          [
                    "natasha",
                    "Natasha"
          ],
          [
                    "nyx",
                    "Nhara"
          ],
          [
                    "nyra",
                    "Nyra Cast"
          ],
          [
                    "oliver",
                    "Oliver Etheon"
          ],
          [
                    "rebeka",
                    "Rebeka Quesada"
          ],
          [
                    "riccardo",
                    "Riccardo"
          ],
          [
                    "rosalinda",
                    "Rosalinda"
          ],
          [
                    "rosaline",
                    "Rosaline Valmont"
          ],
          [
                    "samantha",
                    "Samantha Hutson"
          ],
          [
                    "selene",
                    "Selene Valmont"
          ],
          [
                    "simone",
                    "Simone Deames"
          ],
          [
                    "soben",
                    "Soben"
          ],
          [
                    "sylas",
                    "Sylas Cross"
          ],
          [
                    "syra",
                    "Syra Vael"
          ],
          [
                    "thalzyra",
                    "ThalZyra"
          ],
          [
                    "velaria",
                    "Velaria"
          ],
          [
                    "vera",
                    "Vera Tyrrell"
          ],
          [
                    "violet",
                    "Violet Wild"
          ],
          [
                    "yareth",
                    "Jarez"
          ],
          [
                    "zarek",
                    "Zarek Vael"
          ]
];
        order.push(["nyarlathotep", "Nyarlathotep"], ["ariok", "Ariok"], ["jonathan", "Jonathan"]);
        order.sort((a, b) => a[1].localeCompare(b[1], "es"));
        const currentIndex = order.findIndex(([id]) => id === personajeId);
        if (currentIndex < 0) return;

        const previous = order[(currentIndex - 1 + order.length) % order.length];
        const next = order[(currentIndex + 1) % order.length];
        const previousLink = document.getElementById("previousDossier");
        const nextLink = document.getElementById("nextDossier");
        const position = document.getElementById("dossierPosition");

        previousLink.href = `expediente.html?personaje=${encodeURIComponent(previous[0])}`;
        previousLink.setAttribute("aria-label", `Expediente anterior: ${previous[1]}`);
        document.getElementById("previousDossierName").textContent = previous[1];
        previousLink.hidden = false;

        nextLink.href = `expediente.html?personaje=${encodeURIComponent(next[0])}`;
        nextLink.setAttribute("aria-label", `Expediente siguiente: ${next[1]}`);
        document.getElementById("nextDossierName").textContent = next[1];
        nextLink.hidden = false;

        if (position) position.textContent = `${String(currentIndex + 1).padStart(2, "0")} / ${order.length}`;
    }

    document.addEventListener("DOMContentLoaded", () => {
        const cards = document.querySelectorAll(".character-card");

        cards.forEach(card => {
            card.addEventListener("click", () => {
                const id = card.dataset.id;
                if (!id) return;

                window.location.href = `expediente.html?personaje=${encodeURIComponent(id)}`;
            });
        });
    });
})();
