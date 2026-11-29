/* GALLERY PAGE — filter chips + masonry + lightbox */
(function () {
  const box = document.getElementById('masonry');
  if (!box) return;
  const items = galleryData.slice();
  let current = items;
  function render() {
    current = items;
    box.innerHTML = current.map((it, n) => `<figure class="m-item" style="--d:${n * 0.06}s" data-i="${n}">
      <img src="${it.image}" alt="${it.title}" loading="lazy"><figcaption class="m-cap"><small>${it.category}</small><h4>${it.title}</h4></figcaption></figure>`).join('');
  }
  box.addEventListener('click', e => { const f = e.target.closest('.m-item'); if (f) openLightbox(current, +f.dataset.i); });
  render();
})();
