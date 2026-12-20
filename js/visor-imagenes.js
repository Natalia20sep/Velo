/* Visor compartido por los relatos y las galerías de los expedientes. */
(() => {
  const selectors = '#contenido-relato img[src], #personalAlbum img[src]';
  const dialog = document.createElement('dialog');
  dialog.className = 'velo-image-viewer';
  dialog.setAttribute('aria-label', 'Visor de imágenes');
  dialog.innerHTML = `
    <div class="velo-image-panel">
      <button class="velo-image-close" type="button" aria-label="Cerrar imagen">×</button>
      <div class="velo-image-stage">
        <button class="velo-image-prev" type="button" aria-label="Imagen anterior">‹</button>
        <img class="velo-image-full" alt="">
        <button class="velo-image-next" type="button" aria-label="Imagen siguiente">›</button>
      </div>
      <p class="velo-image-caption" aria-live="polite"></p>
    </div>`;
  document.body.append(dialog);
  const full = dialog.querySelector('.velo-image-full');
  const caption = dialog.querySelector('.velo-image-caption');
  const previous = dialog.querySelector('.velo-image-prev');
  const next = dialog.querySelector('.velo-image-next');
  let images = [], index = 0, trigger = null, previousOverflow = '';

  function prepareImages() {
    document.querySelectorAll(selectors).forEach(image => {
      image.tabIndex = 0;
      image.setAttribute('role', 'button');
      image.setAttribute('aria-label', `Ampliar imagen: ${image.alt || 'imagen del archivo'}`);
    });
  }
  function showImage() {
    const source = images[index];
    if (!source) return;
    full.src = source.currentSrc || source.src;
    full.alt = source.alt || 'Imagen ampliada';
    const label = source.closest('figure')?.querySelector('figcaption')?.textContent?.trim() || source.alt || 'Imagen';
    caption.textContent = images.length > 1 ? `${label} · ${index + 1} / ${images.length}` : label;
    previous.hidden = next.hidden = images.length < 2;
  }
  function open(source) {
    const group = source.closest('#contenido-relato, #personalAlbum');
    images = [...group.querySelectorAll('img[src]')].filter(image => !image.hidden && image.getAttribute('src'));
    index = images.indexOf(source);
    if (index < 0) return;
    trigger = source;
    previousOverflow = document.body.style.overflow;
    showImage();
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    dialog.querySelector('.velo-image-close').focus();
  }
  function move(amount) { if (images.length > 1) { index = (index + amount + images.length) % images.length; showImage(); } }
  document.addEventListener('click', event => {
    const image = event.target.closest(selectors);
    if (!image) return;
    event.preventDefault();
    open(image);
  });
  document.addEventListener('keydown', event => {
    const image = event.target.closest(selectors);
    if (image && (event.key === 'Enter' || event.key === ' ')) { event.preventDefault(); open(image); }
  });
  dialog.querySelector('.velo-image-close').addEventListener('click', () => dialog.close());
  previous.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') { event.preventDefault(); move(-1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); move(1); }
  });
  dialog.addEventListener('close', () => { document.body.style.overflow = previousOverflow; trigger?.focus(); });
  prepareImages();
  ['contenido-relato', 'personalAlbum'].forEach(id => {
    const container = document.getElementById(id);
    if (container) new MutationObserver(prepareImages).observe(container, { childList: true, subtree: true });
  });
})();
