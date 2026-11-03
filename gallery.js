(() => {
  const galleries = [...document.querySelectorAll('[data-gallery]')];
  if (!galleries.length) return;

  const viewer = document.createElement('dialog');
  viewer.className = 'photo-viewer';
  viewer.innerHTML = `
    <button class="photo-viewer__close" type="button" aria-label="Close photo">×</button>
    <button class="photo-viewer__previous" type="button" aria-label="Previous photo">←</button>
    <figure class="photo-viewer__figure"><img alt=""><figcaption></figcaption></figure>
    <button class="photo-viewer__next" type="button" aria-label="Next photo">→</button>`;
  document.body.append(viewer);

  let images = [];
  let index = 0;
  const image = viewer.querySelector('img');
  const caption = viewer.querySelector('figcaption');

  const show = (nextIndex) => {
    index = (nextIndex + images.length) % images.length;
    const current = images[index];
    image.src = current.currentSrc || current.src;
    image.alt = current.alt;
    caption.textContent = `${index + 1} / ${images.length}`;
  };

  galleries.forEach((gallery) => {
    gallery.querySelectorAll('img').forEach((photo) => {
      photo.loading = 'lazy';
      photo.tabIndex = 0;
      photo.setAttribute('role', 'button');
      photo.addEventListener('click', () => {
        images = [...gallery.querySelectorAll('img')];
        show(images.indexOf(photo));
        viewer.showModal();
      });
      photo.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') photo.click();
      });
    });
  });

  viewer.querySelector('.photo-viewer__close').addEventListener('click', () => viewer.close());
  viewer.querySelector('.photo-viewer__previous').addEventListener('click', () => show(index - 1));
  viewer.querySelector('.photo-viewer__next').addEventListener('click', () => show(index + 1));
  viewer.addEventListener('click', (event) => { if (event.target === viewer) viewer.close(); });
  document.addEventListener('keydown', (event) => {
    if (!viewer.open) return;
    if (event.key === 'ArrowLeft') show(index - 1);
    if (event.key === 'ArrowRight') show(index + 1);
  });
})();
