/* Page-specific dynamic content — runs after data.js */

(function () {
  'use strict';

  function slug(text) {
    return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  }

  function serviceSlug(service) {
    return service.slug || slug(service.name);
  }

  function findDentalService(param) {
    const d = window.clinicData;
    if (!d || !d.dentalServices) return null;
    return d.dentalServices.find(s => serviceSlug(s) === param || slug(s.name) === param);
  }

  function findAestheticService(param) {
    const d = window.clinicData;
    if (!d || !d.aestheticServices) return null;
    return d.aestheticServices.find(s => serviceSlug(s) === param || slug(s.name) === param);
  }

  document.addEventListener('DOMContentLoaded', () => {
    const d = window.clinicData;
    if (!d) return;

    /* ===== Home page grids ===== */
    const dentalMini = document.getElementById('dental-mini-grid');
    if (dentalMini) {
      const items = d.dentalServices.filter(s => !s.featured).slice(0, 6);
      const countEl = document.querySelector('.dental-showcase-count');
      if (countEl) countEl.textContent = `${d.dentalServices.length} services`;
      dentalMini.innerHTML = items.map((s, i) =>
        `<a href="service-detail.html?service=${serviceSlug(s)}" class="service-mini">
          <div class="service-mini-top">
            <span class="num">0${i + 1}</span>
            <span class="tag">${s.category}</span>
          </div>
          <h4>${s.name}</h4>
          <p>${s.desc}</p>
          <span class="service-mini-link">Learn more <i class="bi bi-arrow-right"></i></span>
        </a>`).join('');
    }

    const aestheticsGrid = document.getElementById('aesthetics-grid');
    if (aestheticsGrid) {
      aestheticsGrid.innerHTML = d.aestheticServices.slice(0, 6).map(s =>
        `<div class="aesthetic-card">
          <div class="img-wrap"><img src="${s.image}" alt="${s.name}" loading="lazy"></div>
          <div class="aesthetic-body"><h4>${s.name}</h4><p>${s.desc}</p></div>
        </div>`).join('');
    }

    const galleryPreview = document.getElementById('gallery-preview');
    if (galleryPreview && d.images && d.images.gallery) {
      galleryPreview.innerHTML = d.images.gallery.slice(0, 6).map((g, i) =>
        `<div class="gallery-item${i === 0 ? ' tall' : ''}">
          <img src="${g.src}" alt="${g.alt}" loading="lazy">
          <div class="gallery-overlay"><i class="bi bi-arrows-fullscreen"></i></div>
        </div>`).join('');
    }

    const blogPreview = document.getElementById('blog-preview');
    if (blogPreview) {
      blogPreview.innerHTML = d.blogs.slice(0, 3).map(b => {
        const date = new Date(b.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
        return `<article class="blog-card">
          <div class="img-wrap"><img src="${b.image}" alt="${b.title}" loading="lazy"></div>
          <div class="blog-body">
            <div class="blog-meta"><span class="tag">${b.category}</span> <span>${date}</span></div>
            <h4>${b.title}</h4>
            <p>${b.excerpt}</p>
            <a href="blog-detail.html?slug=${slug(b.title)}" class="link-arrow">Read article <i class="bi bi-arrow-right"></i></a>
          </div>
        </article>`;
      }).join('');
    }

    /* ===== Dental treatments page ===== */
    const dentalGrid = document.getElementById('dental-services-grid');
    const serviceFilters = document.getElementById('service-filters');
    if (dentalGrid && serviceFilters) {
      let cat = 'All';
      function renderDental() {
        const items = cat === 'All' ? d.dentalServices : d.dentalServices.filter(s => s.category === cat);
        dentalGrid.innerHTML = items.map(s =>
          `<a href="service-detail.html?service=${serviceSlug(s)}" class="aesthetic-card" id="${serviceSlug(s)}" style="text-decoration:none;color:inherit">
            <div class="img-wrap"><img src="${s.image}" alt="${s.name}" loading="lazy"></div>
            <div class="aesthetic-body"><span class="tag" style="margin-bottom:8px;display:inline-block">${s.category}</span><h4>${s.name}</h4><p>${s.desc}</p></div>
          </a>`).join('');
      }
      serviceFilters.querySelectorAll('.gallery-filter').forEach(btn => {
        btn.addEventListener('click', () => {
          cat = btn.dataset.cat;
          serviceFilters.querySelectorAll('.gallery-filter').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          renderDental();
        });
      });
      renderDental();
    }

    /* ===== Facial aesthetics page ===== */
    const aestheticsFull = document.getElementById('aesthetics-full-grid');
    if (aestheticsFull) {
      aestheticsFull.innerHTML = d.aestheticServices.map(s =>
        `<div class="aesthetic-card" id="${serviceSlug(s)}">
          <div class="img-wrap"><img src="${s.image}" alt="${s.name}" loading="lazy"></div>
          <div class="aesthetic-body"><h4>${s.name}</h4><p>${s.desc}</p></div>
        </div>`).join('');
    }

    /* ===== Blogs listing page ===== */
    const blogList = document.getElementById('blog-list');
    if (blogList) {
      blogList.innerHTML = d.blogs.map(b => {
        const date = new Date(b.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
        return `<article class="blog-card">
          <div class="img-wrap"><img src="${b.image}" alt="${b.title}" loading="lazy"></div>
          <div class="blog-body">
            <div class="blog-meta"><span class="tag">${b.category}</span> <span>${date}</span></div>
            <h4>${b.title}</h4>
            <p>${b.excerpt}</p>
            <a href="blog-detail.html?slug=${slug(b.title)}" class="link-arrow">Read article <i class="bi bi-arrow-right"></i></a>
          </div>
        </article>`;
      }).join('');
    }

    /* ===== Blog detail page ===== */
    const blogDetail = document.getElementById('blog-detail');
    if (blogDetail) {
      const param = new URLSearchParams(window.location.search).get('slug');
      const blog = d.blogs.find(b => slug(b.title) === param);
      if (!blog) {
        blogDetail.innerHTML = '<p class="muted">Article not found. <a href="blogs.html">Back to insights</a></p>';
      } else {
        const date = new Date(blog.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
        document.title = `${blog.title} | Dr Jain's Super Speciality`;
        blogDetail.innerHTML = `
          <div class="blog-meta mb-3"><span class="tag">${blog.category}</span> <span>${date}</span></div>
          <h1 class="serif" style="font-size:clamp(1.8rem,4vw,2.6rem);margin-bottom:20px;line-height:1.2">${blog.title}</h1>
          <div class="img-wrap mb-4" style="aspect-ratio:16/9"><img src="${blog.image}" alt="${blog.title}"></div>
          <div class="blog-content" style="max-width:720px;color:var(--muted);line-height:1.8;font-size:1.02rem">${blog.body.split('\n').map(p => `<p style="margin-bottom:16px">${p}</p>`).join('')}</div>
          <a href="blogs.html" class="link-arrow mt-4" style="display:inline-flex"><i class="bi bi-arrow-left"></i> All insights</a>`;
      }
    }

    /* ===== Service detail page ===== */
    const serviceDetail = document.getElementById('service-detail');
    if (serviceDetail) {
      const param = new URLSearchParams(window.location.search).get('service');
      const dental = findDentalService(param);
      const aesthetic = !dental ? findAestheticService(param) : null;
      const service = dental || aesthetic;

      if (!service) {
        serviceDetail.innerHTML = '<p class="muted">Treatment not found. <a href="dental-treatments.html">Browse dental treatments</a> or <a href="facial-aesthetics.html">aesthetic services</a>.</p>';
      } else {
        document.title = `${service.name} | Dr Jain's Super Speciality`;
        const category = service.category ? `<span class="tag" style="margin-bottom:12px;display:inline-block">${service.category}</span>` : '';
        serviceDetail.innerHTML = `
          ${category}
          <h1 class="serif" style="font-size:clamp(1.8rem,4vw,2.6rem);margin-bottom:16px;line-height:1.15">${service.name}</h1>
          <p class="muted" style="font-size:1.05rem;margin-bottom:28px;max-width:640px">${service.desc}</p>
          <div class="img-wrap mb-4" style="aspect-ratio:16/10;max-height:420px"><img src="${service.image}" alt="${service.name}"></div>
          <p style="color:var(--muted);max-width:640px;margin-bottom:28px">Every treatment at Dr Jain's Super Speciality begins with a thorough consultation. Our team will assess your needs, explain your options clearly, and recommend a plan tailored to you.</p>
          <div class="btn-grid-2">
            <a href="appointment.html" class="btn btn-primary">Book Appointment</a>
            <a href="tel:+919910065989" class="btn btn-outline js-phone-primary"><i class="bi bi-telephone"></i> Call Clinic</a>
          </div>`;
      }
    }
  });
})();
