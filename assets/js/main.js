/* Dr Jain's Super Speciality — Main interactions
   Vanilla JS, no dependencies */

(function () {
  'use strict';

  /* ===== Helper ===== */
  const $ = (s, ctx = document) => ctx.querySelector(s);
  const $$ = (s, ctx = document) => Array.from(ctx.querySelectorAll(s));
  const d = window.clinicData || {};

  /* ===== Header scroll ===== */
  const header = $('.site-header');
  if (header) {
    const onScroll = () => {
      if (window.scrollY > 20) header.classList.add('scrolled');
      else header.classList.remove('scrolled');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ===== Mobile drawer ===== */
  const menuToggle = $('.menu-toggle');
  const drawer = $('.mobile-drawer');
  const overlay = $('.overlay');

  function openDrawer() {
    if (!drawer) return;
    drawer.classList.add('open');
    overlay && overlay.classList.add('visible');
    document.body.style.overflow = 'hidden';
    menuToggle && menuToggle.classList.add('open');
  }
  function closeDrawer() {
    if (!drawer) return;
    drawer.classList.remove('open');
    overlay && overlay.classList.remove('visible');
    document.body.style.overflow = '';
    menuToggle && menuToggle.classList.remove('open');
  }
  menuToggle && menuToggle.addEventListener('click', openDrawer);
  overlay && overlay.addEventListener('click', closeDrawer);
  $('.drawer-close') && $('.drawer-close').addEventListener('click', closeDrawer);

  $$('.drawer-link[data-toggle]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      link.closest('.drawer-item').classList.toggle('open');
    });
  });

  $$('a[href^="#"]').forEach(a => {
    a.addEventListener('click', () => closeDrawer());
  });

  /* ===== Reveal animations ===== */
  const revealEls = $$('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in'));
  }

  /* ===== FAQ accordion ===== */
  $$('.faq-item').forEach(item => {
    const q = $('.faq-question', item);
    q && q.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      $$('.faq-item').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  /* ===== Back to top ===== */
  const backBtn = $('.back-to-top');
  if (backBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 600) backBtn.classList.add('visible');
      else backBtn.classList.remove('visible');
    }, { passive: true });
    backBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* ===== Populate dynamic data ===== */

  // WhatsApp links
  if (d.whatsapp) {
    const waUrl = `https://wa.me/${d.whatsapp}?text=${encodeURIComponent(d.whatsappMessage || '')}`;
    $$('.js-whatsapp').forEach(el => { el.href = waUrl; });
  }

  // Tel links
  if (d.phones) {
    $$('.js-phone-primary').forEach(el => { el.href = `tel:${d.phones.primary.replace(/\s/g, '')}`; });
    $$('.js-phone-secondary').forEach(el => { el.href = `tel:${d.phones.secondary.replace(/\s/g, '')}`; });
    $$('.js-phone-rajnish').forEach(el => { el.href = `tel:${d.phones.drRajnish.replace(/\s/g, '')}`; });
    $$('.js-phone-pratibha').forEach(el => { el.href = `tel:${d.phones.drPratibha.replace(/\s/g, '')}`; });
    $$('.js-phone-text-primary').forEach(el => { el.textContent = d.phones.primary; });
    $$('.js-phone-text-secondary').forEach(el => { el.textContent = d.phones.secondary; });
    $$('.js-phone-text-rajnish').forEach(el => { el.textContent = d.phones.drRajnish; });
    $$('.js-phone-text-pratibha').forEach(el => { el.textContent = d.phones.drPratibha; });
  }

  // Email
  if (d.email) {
    $$('.js-email').forEach(el => { el.href = `mailto:${d.email}`; });
    $$('.js-email-text').forEach(el => { el.textContent = d.email; });
  }

  // Footer hours
  const hoursContainer = $('.js-footer-hours');
  if (hoursContainer && d.hours) {
    hoursContainer.innerHTML = d.hours.map(h =>
      `<li><span class="day">${h.day}</span><span class="time">${h.time}</span></li>`
    ).join('');
  }

  // Location hours
  $$('.js-location-hours').forEach(container => {
    if (d.hours) {
      container.innerHTML = d.hours.map(h =>
        `<li><span class="day">${h.day}</span><span class="time">${h.time}</span></li>`
      ).join('');
    }
  });

  // Footer services
  const dentalFooter = $('.js-footer-dental');
  if (dentalFooter && d.dentalServices) {
    dentalFooter.innerHTML = d.dentalServices.slice(0, 8).map(s =>
      `<li><a href="dental-treatments.html">${s.name}</a></li>`
    ).join('');
  }
  const aestheticFooter = $('.js-footer-aesthetic');
  if (aestheticFooter && d.aestheticServices) {
    aestheticFooter.innerHTML = d.aestheticServices.slice(0, 8).map(s =>
      `<li><a href="facial-aesthetics.html">${s.name}</a></li>`
    ).join('');
  }

  // Footer locations
  const locFooter = $('.js-footer-locations');
  if (locFooter && d.locations) {
    locFooter.innerHTML = d.locations.map(l =>
      `<li><a href="contact.html">${l.name}</a></li>`
    ).join('');
  }

  /* ===== Testimonials (if container exists) ===== */
  const testimonialContainer = $('.js-testimonial-featured');
  if (testimonialContainer && d.testimonials) {
    const thumbsContainer = $('.js-testimonial-thumbs');
    let current = 0;

    const render = (i) => {
      const t = d.testimonials[i];
      const initials = t.name.split(' ').map(w => w[0]).join('').slice(0, 2);
      const stars = '<i class="bi bi-star-fill"></i>'.repeat(t.rating || 5);
      testimonialContainer.innerHTML = `
        <div class="quote-mark">"</div>
        <blockquote>${t.text}</blockquote>
        <div class="author">
          <div class="avatar">${initials}</div>
          <div style="text-align:left">
            <h4>${t.name}</h4>
            <div class="stars">${stars}</div>
          </div>
        </div>`;
      $$('.testimonial-thumb').forEach((th, idx) => {
        th.classList.toggle('active', idx === i);
      });
    };

    if (thumbsContainer) {
      thumbsContainer.innerHTML = d.testimonials.map((t, i) => {
        const initials = t.name.split(' ').map(w => w[0]).join('').slice(0, 2);
        const stars = '<i class="bi bi-star-fill"></i>'.repeat(t.rating || 5);
        return `<button class="testimonial-thumb" data-i="${i}" type="button">
          <div class="avatar" style="width:36px;height:36px;font-size:0.78rem">${initials}</div>
          <div style="text-align:left">
            <h5>${t.name}</h5>
            <div class="stars">${stars}</div>
          </div>
        </button>`;
      }).join('');

      $$('.testimonial-thumb').forEach(th => {
        th.addEventListener('click', () => {
          current = parseInt(th.dataset.i, 10);
          render(current);
        });
      });
    }
    render(0);

    // Swipe support
    if (testimonialContainer) {
      let startX = 0;
      testimonialContainer.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
      }, { passive: true });
      testimonialContainer.addEventListener('touchend', (e) => {
        const diff = e.changedTouches[0].clientX - startX;
        if (Math.abs(diff) > 50) {
          if (diff < 0) current = (current + 1) % d.testimonials.length;
          else current = (current - 1 + d.testimonials.length) % d.testimonials.length;
          render(current);
        }
      }, { passive: true });
    }
  }

  /* ===== FAQ injection (if container exists) ===== */
  const faqContainer = $('.js-faq-list');
  if (faqContainer && d.faqs) {
    faqContainer.innerHTML = d.faqs.map(f =>
      `<div class="faq-item">
        <button class="faq-question" type="button">${f.q}<i class="bi bi-plus-lg"></i></button>
        <div class="faq-answer"><p>${f.a}</p></div>
      </div>`
    ).join('');
    // Re-bind
    $$('.faq-item').forEach(item => {
      const q = $('.faq-question', item);
      q && q.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');
        $$('.faq-item').forEach(i => i.classList.remove('open'));
        if (!isOpen) item.classList.add('open');
      });
    });
  }

  /* ===== Toast ===== */
  window.showToast = function (msg, icon = 'bi-check-circle') {
    const existing = $('.toast');
    if (existing) existing.remove();
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="bi ${icon}"></i> ${msg}`;
    document.body.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('visible'));
    setTimeout(() => {
      toast.classList.remove('visible');
      setTimeout(() => toast.remove(), 400);
    }, 3200);
  };

  /* ===== Smooth scroll for anchor links ===== */
  $$('a[href^="#"]:not([href="#"])').forEach(a => {
    a.addEventListener('click', (e) => {
      const target = $(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ===== Active nav ===== */
  const path = window.location.pathname.split('/').pop() || 'index.html';
  $$('.nav-link, .drawer-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href && href === path) link.classList.add('active');
  });

})();
