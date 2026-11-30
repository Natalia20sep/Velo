/* =========================================================
   VELO · GALERÍA
   ========================================================= */

const galleryImages = [
  "../../imagenes/ships/Alara y Amara/Alara y Amara (1).png",
  "../../imagenes/ships/Bastión/Bastión (1).png",
  "../../imagenes/ships/Bastión/Bastión (2).png",
  "../../imagenes/ships/Bastión/Bastión (3).png",
  "../../imagenes/ships/Conchi y Concho/Conchi y Concho (1).png",
  "../../imagenes/ships/Elías y Livya/Elías y Livya (1).png",
  "../../imagenes/ships/Elías y Livya/Elías y Livya (2).png",
  "../../imagenes/ships/Elías y Livya/Elías y Livya (3).png",
  "../../imagenes/ships/Elías y Livya/Elías y Livya (4).png",
  "../../imagenes/ships/Elías y Lysara/Elías y Lysara (1).png",
  "../../imagenes/ships/Elías y Lysara/Elías y Lysara (2).png",
  "../../imagenes/ships/Elías y Lysara/Elías y Lysara (3).png",
  "../../imagenes/ships/Elías y Lysara/Elías y Lysara (4).png",
  "../../imagenes/ships/Elías y Lysara/Elías y Lysara (5).png",
  "../../imagenes/ships/Elías y Natasha/Elías y Natasha (1).png",
  "../../imagenes/ships/Elías y Vera/Elías y Vera (1).png",
  "../../imagenes/ships/Elías, Kassian y Bella/Elías, Kassian y Bella (1).png",
  "../../imagenes/ships/Familia Vael/Familia Vael (1).png",
  "../../imagenes/ships/Garret y Bella/Garret y Bella (1).webp",
  "../../imagenes/ships/Garret y Elías/Garret y Elías (1).png",
  "../../imagenes/ships/Garret y Lysara/Garret y Lysara (1).png",
  "../../imagenes/ships/Garret y Lysara/Garret y Lysara (2).png",
  "../../imagenes/ships/Garret y Sylas/Garret y Sylas (1).png",
  "../../imagenes/ships/Hera y Alessandro/Hera y Alessandro (1).jpeg",
  "../../imagenes/ships/Hera y Alessandro/Hera y Alessandro (2).jpeg",
  "../../imagenes/ships/Hera y Garret/Hera y Garret (1).png",
  "../../imagenes/ships/Hera y Garret/Hera y Garret (2).png",
  "../../imagenes/ships/Hera y Garret/Hera y Garret (3).png",
  "../../imagenes/ships/Hera y Lysara/Hera y Lysara (1).png",
  "../../imagenes/ships/Hera y Lysara/Hera y Lysara (1).webp",
  "../../imagenes/ships/Hera y Lysara/Hera y Lysara (2).webp",
  "../../imagenes/ships/Hera y Lysara/Hera y Lysara (3).webp",
  "../../imagenes/ships/Hera y Lysara/Hera y Lysara (4).webp",
  "../../imagenes/ships/Hera y Lysara/Hera y Lysara (5).webp",
  "../../imagenes/ships/Hera y Lysara/Hera y Lysara (6).webp",
  "../../imagenes/ships/Hera y Lysara/Hera y Lysara (7).webp",
  "../../imagenes/ships/Hera y Lysara/Hera y Lysara (8).webp",
  "../../imagenes/ships/Hera y Riccardo/Hera y Riccardo (1).png",
  "../../imagenes/ships/Hera y Riccardo/Hera y Riccardo (2).png",
  "../../imagenes/ships/Hera y Riccardo/Hera y Riccardo (3).png",
  "../../imagenes/ships/Kael y Garret/Kael y Garret (1).png",
  "../../imagenes/ships/Kael y Vera/Kael y Vera (1).png",
  "../../imagenes/ships/Kael y Vera/Kael y Vera (2).png",
  "../../imagenes/ships/Kael y Vera/Kael y Vera (3).png",
  "../../imagenes/ships/Kael y Vera/Kael y Vera (4).png",
  "../../imagenes/ships/Kael y Vera/Kael y Vera (5).png",
  "../../imagenes/ships/Kael y Vera/Kael y Vera (6).png",
  "../../imagenes/ships/Kael y Vera/Kael y Vera (7).png",
  "../../imagenes/ships/Kael y Vera/Kael y Vera (8).png",
  "../../imagenes/ships/Kassian y Simone/Kassian y Simone (1).png",
  "../../imagenes/ships/Natasha y Garret/Natasha y Garret (1).png",
  "../../imagenes/ships/Natasha y Garret/Natasha y Garret (1).webp",
  "../../imagenes/ships/Natasha y Garret/Natasha y Garret (2).webp",
  "../../imagenes/ships/Selene y Garret/Selene y Garret (1).png",
  "../../imagenes/ships/Selene y Garret/Selene y Garret (2).png",
  "../../imagenes/ships/Selene y Garret/Selene y Garret (3).png",
  "../../imagenes/ships/Selene y Garret/Selene y Garret (4).png",
  "../../imagenes/ships/Selene y Kael/Selene y Kael (1).png",
  "../../imagenes/ships/Selene y Kael/Selene y Kael (2).png",
  "../../imagenes/ships/Selene y Nyra/Selene y Nyra (1).png",
  "../../imagenes/ships/Simone y Lysara/Simone y Lysara (1).png",
  "../../imagenes/ships/Simone y Lysara/Simone y Lysara (2).png",
  "../../imagenes/ships/Simone y Lysara/Simone y Lysara (3).png",
  "../../imagenes/ships/Simone y Lysara/Simone y Lysara (4).png",
  "../../imagenes/ships/Syra y Darian/Syra y Darian (1).jpeg",
  "../../imagenes/ships/Syra y Elias/Syra y Elías (1).jpeg",
  "../../imagenes/ships/Syra y Elias/Syra y Elías (2).jpeg",
  "../../imagenes/ships/Syra y Elias/Syra y Elías (3).jpeg",
  "../../imagenes/ships/Syra y Elias/Syra y Elías (4).jpeg",
  "../../imagenes/ships/Syra y Elias/Syra y Elías (5).jpeg",
  "../../imagenes/ships/Syra y Elias/Syra y Elías (6).jpeg",
  "../../imagenes/ships/Syra y Elias/Syra y Elías (7).jpeg",
  "../../imagenes/ships/Syra y Elias/Syra y Elías (8).jpeg",
  "../../imagenes/ships/Syra y Elias/Syra y Elías (1).png",
  "../../imagenes/ships/Syra y Elias/Syra y Elías (2).png",
  "../../imagenes/ships/Syra y Elias/Syra y Elías (3).png",
  "../../imagenes/ships/Syra y Elias/Syra y Elías (4).png",
  "../../imagenes/ships/Syra y Elias/Syra y Elías (5).png",
  "../../imagenes/ships/Syra y Elias/Syra y Elías (6).png",
  "../../imagenes/ships/Syra y Elias/Syra y Elías (7).png",
  "../../imagenes/ships/Syra y Elias/Syra y Elías (8).png",
  "../../imagenes/ships/Syra y Elias/Syra y Elías (9).png",
  "../../imagenes/ships/Syra y Elias/Syra y Elías (10).png",
  "../../imagenes/ships/Syra y Elias/Syra y Elías (11).png",
  "../../imagenes/ships/Syra y Elias/Syra y Elías (12).png",
  "../../imagenes/ships/Syra y Elias/Syra y Elías (13).png",
  "../../imagenes/ships/Syra y Elias/Syra y Elías (14).png",
  "../../imagenes/ships/Syra y Elias/Syra y Elías (15).png",
  "../../imagenes/ships/Syra y Elias/Syra y Elías (16).png",
  "../../imagenes/ships/Syra y Elias/Syra y Elías (17).png",
  "../../imagenes/ships/Syra y Elias/Syra y Elías (1).webp",
  "../../imagenes/ships/Syra y Garret/Syra y Garret (1).jpeg",
  "../../imagenes/ships/Syra y Hera/Syra y Hera (1).webp",
  "../../imagenes/ships/Syra y Hera/Syra y Hera (2).webp",
  "../../imagenes/ships/Syra y Hera/Syra y Hera (1).png",
  "../../imagenes/ships/Syra y Hera/Syra y Hera (2).png",
  "../../imagenes/ships/Syra y Hera/Syra y Hera (3).png",
  "../../imagenes/ships/Syra y Hera/Syra y Hera (4).png",
  "../../imagenes/ships/Syra y Hera/Syra y Hera (5).png",
  "../../imagenes/ships/Syra y Kael/Syra y Kael (1).png",
  "../../imagenes/ships/Syra y Kael/Syra y Kael (2).png",
  "../../imagenes/ships/Syra y Kael/Syra y Kael (3).png",
  "../../imagenes/ships/Syra y Nyra/Syra y Nyra (1).png",
  "../../imagenes/ships/Syra y Nyx/Syra y Nyx (1).png",
  "../../imagenes/ships/Syra y Selene/Syra y Selene (1).png",
  "../../imagenes/ships/Syra y Selene/Syra y Selene (2).png",
  "../../imagenes/ships/Syra y Selene/Syra y Selene (3).png",
  "../../imagenes/ships/Syra y Vera/Syra y Vera (1).png",
  "../../imagenes/ships/Syra y Vera/Syra y Vera (2).png",
  "../../imagenes/ships/Syra y Vera/Syra y Vera (3).png",
  "../../imagenes/ships/Syra y Vera/Syra y Vera (4).png",
  "../../imagenes/ships/Syra y Vera/Syra y Vera (5).png",
  "../../imagenes/ships/Syra y Zarek/Syra y Zarek (1).png",
  "../../imagenes/ships/Syra y Zarek/Syra y Zarek (2).png",
  "../../imagenes/ships/Syra, Garret y Elías/Syra, Garret y Elías (1).png",
  "../../imagenes/ships/Syra, Garret y Elías/Syra, Garret y Elías (2).png",
  "../../imagenes/ships/Syra, Selene y Elias/Syra, Selene y Elías (1).png",
  "../../imagenes/ships/Syra, Selene y Elias/Syra, Selene y Elías (2).png",
  "../../imagenes/ships/Syra, Selene y Garret/Syra, Selene y Garret (1).png",
  "../../imagenes/ships/Syra, Selene y Garret/Syra, Selene y Garret (2).png",
  "../../imagenes/ships/ThalZyra y Bella/ThalZyra y Bella (1).png",
  "../../imagenes/ships/Zarek y Elara/Zarek y Elara (1).png",
];

// La carpeta `imagenes/ships` se retiró del proyecto. Mantener esta galería
// vacía evita solicitar rutas que ya no existen hasta que se añadan imágenes
// nuevas.
galleryImages.length = 0;

/* =========================================================
   ELEMENTOS
   ========================================================= */

const galleryGrid = document.getElementById("galleryGrid");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const imageCounter = document.getElementById("imageCounter");
const closeLightbox = document.getElementById("closeLightbox");
const prevImage = document.getElementById("prevImage");
const nextImage = document.getElementById("nextImage");

let currentImage = 0;

/* =========================================================
   CREAR GALERÍA
   ========================================================= */

galleryImages.forEach((src, index) => {
  const item = document.createElement("article");
  item.className = "gallery-item";
  item.setAttribute("tabindex", "0");

  const image = document.createElement("img");
  image.src = src;
  image.alt = `Imagen de VELO ${index + 1}`;
  image.loading = "lazy";

  item.appendChild(image);
  galleryGrid.appendChild(item);

  item.addEventListener("click", () => {
    openLightbox(index);
  });

  item.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openLightbox(index);
    }
  });
});

/* =========================================================
   ABRIR VISOR
   ========================================================= */

function openLightbox(index) {
  currentImage = index;
  updateLightbox();

  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";

  closeLightbox.focus();
}

/* =========================================================
   ACTUALIZAR IMAGEN
   ========================================================= */

function updateLightbox() {
  lightboxImage.src = galleryImages[currentImage];
  lightboxImage.alt = `Imagen de VELO ${currentImage + 1}`;

  imageCounter.textContent = `${String(currentImage + 1).padStart(2, "0")} / ${String(galleryImages.length).padStart(2, "0")}`;
}

/* =========================================================
   CERRAR VISOR
   ========================================================= */

function closeViewer() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

/* =========================================================
   NAVEGACIÓN
   ========================================================= */

function showPrevious() {
  currentImage =
    (currentImage - 1 + galleryImages.length) % galleryImages.length;

  updateLightbox();
}

function showNext() {
  currentImage = (currentImage + 1) % galleryImages.length;

  updateLightbox();
}

prevImage.addEventListener("click", showPrevious);
nextImage.addEventListener("click", showNext);
closeLightbox.addEventListener("click", closeViewer);

/* =========================================================
   TECLADO
   ========================================================= */

document.addEventListener("keydown", (event) => {
  if (!lightbox.classList.contains("open")) {
    return;
  }

  if (event.key === "ArrowLeft") {
    showPrevious();
  }

  if (event.key === "ArrowRight") {
    showNext();
  }

  if (event.key === "Escape") {
    closeViewer();
  }
});

/* =========================================================
   CERRAR AL PULSAR FUERA
   ========================================================= */

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    closeViewer();
  }
});
