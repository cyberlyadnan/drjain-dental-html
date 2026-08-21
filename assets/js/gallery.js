/* Gallery filtering + lightbox — vanilla JS */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    const d = window.clinicData;
    if (!d || !d.images || !d.images.gallery) return;
    const grid = document.getElementById('gallery-grid');
    const filterBar = document.getElementById('gallery-filters');
    if (!grid) return;

    const categories = ['All', 'Dental Clinic', 'Radiance Dental & Cosmetic Centre'];
    let currentCategory = 'All';
    let lightboxIndex = 0;
    let currentItems = [];

    function renderFilters() {
      if (!filterBar) return;
      filterBar.innerHTML = categories.map(c =>
        `<button class="gallery-filter${c === currentCategory ? ' active' : ''}" data-cat="${c}" type="button">${c}</button>`
      ).join('');
      filterBar.querySelectorAll('.gallery-filter').forEach(btn => {
        btn.addEventListener('click', () => {
          currentCategory = btn.dataset.cat;
          renderFilters();
          renderGrid();
        });
      });
    }

    function renderGrid() {
      currentItems = currentCategory === 'All'
        ? d.images.gallery
        : d.images.gallery.filter(g => g.category === currentCategory);

      grid.innerHTML = currentItems.map((g, i) =>
        `<div class="gallery-item${i === 0 || i === 3 ? ' tall' : ''}" data-i="${i}">
          <img src="${g.src}" alt="${g.alt}" loading="lazy">
          <div class="gallery-overlay"><i class="bi bi-arrows-fullscreen"></i></div>
        </div>`
      ).join('');

      grid.querySelectorAll('.gallery-item').forEach(item => {
        item.addEventListener('click', () => openLightbox(parseInt(item.dataset.i, 10)));
      });
    }

    // Lightbox
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCounter = document.getElementById('lightbox-counter');

    function openLightbox(i) {
      lightboxIndex = i;
      updateLightbox();
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
    function closeLightbox() {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
    }
    function updateLightbox() {
      const item = currentItems[lightboxIndex];
      if (!item) return;
      lightboxImg.src = item.src;
      lightboxImg.alt = item.alt;
      lightboxCounter.textContent = `${lightboxIndex + 1} / ${currentItems.length}`;
    }
    function next() {
      lightboxIndex = (lightboxIndex + 1) % currentItems.length;
      updateLightbox();
    }
    function prev() {
      lightboxIndex = (lightboxIndex - 1 + currentItems.length) % currentItems.length;
      updateLightbox();
    }

    if (lightbox) {
      document.getElementById('lightbox-close') && document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
      document.getElementById('lightbox-next') && document.getElementById('lightbox-next').addEventListener('click', next);
      document.getElementById('lightbox-prev') && document.getElementById('lightbox-prev').addEventListener('click', prev);
      lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });

      document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('open')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') next();
        if (e.key === 'ArrowLeft') prev();
      });

      // Swipe
      let startX = 0;
      lightbox.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
      lightbox.addEventListener('touchend', (e) => {
        const diff = e.changedTouches[0].clientX - startX;
        if (Math.abs(diff) > 50) { diff < 0 ? next() : prev(); }
      }, { passive: true });
    }

    renderFilters();
    renderGrid();
  });
})();
