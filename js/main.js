/**
 * PRABHAS GARI VINDHU — shared behaviour for every page
 * (animations, scroll fade in/out, page transitions, modals, slider, FAQ, form)
 */
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- active nav link (by <body data-page>) ---------- */
  const page = document.body.dataset.page || 'home';
  $$('.nav-link').forEach(a => a.classList.toggle('active', a.dataset.page === page));

  /* ---------- mobile drawer ---------- */
  const toggle = $('#mobile-nav-toggle'), drawer = $('#mobile-menu-drawer');
  if (toggle && drawer) {
    const setOpen = o => { drawer.classList.toggle('open', o); toggle.setAttribute('aria-expanded', o); };
    toggle.addEventListener('click', e => { e.stopPropagation(); setOpen(!drawer.classList.contains('open')); });
    // tap anywhere outside the menu, tap a link, press Esc, or scroll away -> close
    document.addEventListener('click', e => { if (drawer.classList.contains('open') && (!drawer.contains(e.target) || e.target.closest('a'))) setOpen(false); });
    addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });
    addEventListener('resize', () => { if (innerWidth > 900) setOpen(false); });
    addEventListener('scroll', () => { if (drawer.classList.contains('open')) setOpen(false); }, { passive: true });
  }

  /* ---------- scroll progress, sticky header, back-to-top, parallax ---------- */
  const bar = $('.scroll-progress'), header = $('.site-header'), topBtn = $('.to-top');
  const heroBg = $('.page-hero-bg');
  let ticking = false;
  function onScroll() {
    const y = window.scrollY, max = document.documentElement.scrollHeight - innerHeight;
    if (bar) bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    if (header) header.classList.toggle('scrolled', y > 40);
    if (topBtn) topBtn.classList.toggle('show', y > 500);
    if (heroBg && !reduce) heroBg.style.transform = `translateY(${y * 0.25}px)`;
    ticking = false;
  }
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();
  if (topBtn) topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---------- scroll reveal: fade IN when entering, fade OUT when leaving ---------- */
  const revealSel = '.reveal,.reveal-left,.reveal-right,.reveal-zoom,.reveal-down';
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => e.target.classList.toggle('in-view', e.isIntersecting));
  }, { threshold: 0.12, rootMargin: '-6% 0px -6% 0px' });
  $$(revealSel).forEach(el => io.observe(el));
  // auto-stagger children of .stagger containers
  $$('.stagger').forEach(box => {
    Array.from(box.children).forEach((c, i) => { c.style.setProperty('--d', (i * 0.09) + 's'); if (!c.matches(revealSel)) { c.classList.add('reveal'); io.observe(c); } });
  });

  /* ---------- page title: letter-by-letter entrance ---------- */
  const title = $('.page-title');
  if (title && !reduce) {
    const txt = title.textContent; title.setAttribute('aria-label', txt); title.textContent = '';
    [...txt].forEach((c, i) => {
      const s = document.createElement('span'); s.className = 'ch'; s.setAttribute('aria-hidden', 'true');
      s.textContent = c === ' ' ? '\u00A0' : c; s.style.animationDelay = (0.15 + i * 0.045) + 's'; title.appendChild(s);
    });
  }

  /* ---------- count-up numbers ---------- */
  const cio = new IntersectionObserver(entries => entries.forEach(e => {
    const el = e.target;
    if (!e.isIntersecting) { el.dataset.done = ''; return; }
    if (el.dataset.done) return; el.dataset.done = '1';
    const end = parseFloat(el.dataset.count), dec = (el.dataset.count.split('.')[1] || '').length, suf = el.dataset.suffix || '';
    const t0 = performance.now(), dur = 1800;
    (function step(t) {
      const p = Math.min((t - t0) / dur, 1), v = end * (1 - Math.pow(1 - p, 3));
      el.textContent = v.toFixed(dec) + suf; if (p < 1) requestAnimationFrame(step);
    })(t0);
  }), { threshold: 0.6 });
  $$('[data-count]').forEach(el => cio.observe(el));

  /* ---------- 3D tilt on hover ---------- */
  if (!reduce && matchMedia('(hover:hover)').matches) {
    $$('.tilt').forEach(el => {
      el.addEventListener('mousemove', e => {
        const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        el.style.setProperty('transform', `perspective(800px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg) translateY(-6px)`, 'important');
      });
      el.addEventListener('mouseleave', () => { el.style.removeProperty('transform'); });
    });
  }

  /* ---------- button ripple ---------- */
  document.addEventListener('click', e => {
    const b = e.target.closest('.btn-gold-pill,.btn-gold-outline,.chip-btn,.category-tab-btn');
    if (!b) return;
    const r = b.getBoundingClientRect(), d = Math.max(r.width, r.height), s = document.createElement('span');
    s.className = 'ripple'; s.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
    if (getComputedStyle(b).position === 'static') b.style.position = 'relative';
    b.style.overflow = 'hidden'; b.appendChild(s); setTimeout(() => s.remove(), 650);
  });

  /* ---------- page-to-page fade transition ---------- */
  const wipe = document.createElement('div'); wipe.className = 'page-wipe'; document.body.appendChild(wipe);
  window.addEventListener('pageshow', () => wipe.classList.remove('on'));
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (e.defaultPrevented || !a || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank') return;
    const h = a.getAttribute('href');
    if (!h || /^(#|tel:|mailto:|https?:|javascript:)/.test(h)) return;
    e.preventDefault(); wipe.classList.add('on');
    setTimeout(() => { location.href = h; }, reduce ? 0 : 420);
  });

  /* ---------- favourite hearts ---------- */
  const heartSvg = f => `<svg width="19" height="19" viewBox="0 0 24 24" fill="${f ? '#b91c1c' : 'none'}" stroke="${f ? '#b91c1c' : 'currentColor'}" stroke-width="1.8"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`;
  let saved = []; try { saved = JSON.parse(sessionStorage.getItem('pgv-favs') || '[]'); } catch (_) {}
  const favs = new Set(saved);
  $$('.btn-heart').forEach(b => {
    const k = b.dataset.dish; if (favs.has(k)) { b.classList.add('active'); b.innerHTML = heartSvg(true); }
    b.addEventListener('click', e => {
      e.preventDefault(); e.stopPropagation();
      const on = !favs.has(k); on ? favs.add(k) : favs.delete(k);
      b.classList.toggle('active', on); b.innerHTML = heartSvg(on);
      b.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.5)' }, { transform: 'scale(1)' }], { duration: 400 });
      try { sessionStorage.setItem('pgv-favs', JSON.stringify([...favs])); } catch (_) {}
    });
  });

  /* ---------- dish modal (used by menu + specialities) ---------- */
  const dishModal = $('#dish-detail-modal'), dishBody = $('#dish-modal-body');
  window.openDishModal = function (d) {
    if (!dishModal) return;
    dishBody.innerHTML = `
      <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:1rem;margin-bottom:1rem">
        <div>
          <div style="display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:6px">
            <div class="${d.isVeg ? 'veg-badge-box' : 'nonveg-badge-box'}"><div class="${d.isVeg ? 'veg-badge-dot' : 'nonveg-badge-dot'}"></div></div>
            <span style="font-size:.8rem;color:${d.isVeg ? '#1f8b4c' : '#c0392b'};font-weight:600">${d.isVeg ? 'Pure Vegetarian' : 'Non-Vegetarian'}</span>
            ${d.badge ? `<span style="font-size:.72rem;padding:2px 8px;border-radius:9999px;background:var(--bg-ivory);color:var(--accent);border:1px solid var(--border-beige);font-weight:600">${d.badge}</span>` : ''}
          </div>
          <h3 class="font-serif" style="font-size:1.45rem;color:var(--text-primary);line-height:1.25">${d.name}</h3>
        </div>
        <span style="font-size:1.35rem;font-weight:700;color:var(--accent);white-space:nowrap">₹${d.price}</span>
      </div>
      <p style="color:var(--text-muted);line-height:1.7;font-size:.95rem;margin-bottom:1.5rem">${d.description}</p>
      <div style="display:flex;align-items:center;justify-content:space-between;padding-top:1rem;border-top:1px solid var(--border-beige)">
        <div style="color:var(--accent)"><span>★</span> <b>${d.rating}</b> <span style="color:var(--text-muted);font-size:.85rem">(${d.reviewsCount} Ratings)</span></div>
        <a class="btn-gold-pill" href="tel:+918096977779" style="padding:.45rem 1.25rem;font-size:.88rem">Call to Order</a>
      </div>`;
    dishModal.classList.add('active');
  };
  $('#close-dish-modal')?.addEventListener('click', () => dishModal.classList.remove('active'));
  dishModal?.addEventListener('click', e => { if (e.target === dishModal) dishModal.classList.remove('active'); });

  /* ---------- reusable lightbox ---------- */
  const lb = $('#gallery-lightbox');
  if (lb) {
    let list = [], idx = 0;
    const img = $('#lightbox-img'), thumbs = $('#lightbox-thumbs');
    function show(i) {
      idx = (i + list.length) % list.length; const it = list[idx];
      img.style.opacity = .3; setTimeout(() => { img.src = it.image; img.alt = it.title; img.style.opacity = 1; }, 120);
      $('#lightbox-category').textContent = it.category; $('#lightbox-counter').textContent = `${idx + 1} / ${list.length}`;
      $('#lightbox-title').textContent = it.title; $('#lightbox-desc').textContent = it.description || '';
      thumbs.innerHTML = list.map((t, n) => `<div class="lightbox-thumb ${n === idx ? 'active' : ''}" data-i="${n}"><img src="${t.image}" alt=""></div>`).join('');
      $$('.lightbox-thumb', thumbs).forEach(t => t.addEventListener('click', e => { e.stopPropagation(); show(+t.dataset.i); }));
    }
    window.openLightbox = (items, i = 0) => { list = items; show(i); lb.classList.add('active'); };
    $('#close-lightbox').addEventListener('click', () => lb.classList.remove('active'));
    lb.addEventListener('click', e => { if (e.target === lb) lb.classList.remove('active'); });
    $('#lightbox-prev').addEventListener('click', e => { e.stopPropagation(); show(idx - 1); });
    $('#lightbox-next').addEventListener('click', e => { e.stopPropagation(); show(idx + 1); });
    addEventListener('keydown', e => {
      if (!lb.classList.contains('active')) return;
      if (e.key === 'ArrowLeft') show(idx - 1); if (e.key === 'ArrowRight') show(idx + 1);
    });
  }
  addEventListener('keydown', e => { if (e.key === 'Escape') $$('.modal-overlay.active').forEach(m => m.classList.remove('active')); });

  /* ---------- home gallery teaser -> open lightbox ---------- */
  $$('[data-lb]').forEach(el => el.addEventListener('click', e => {
    if (window.openLightbox && window.galleryData) { e.preventDefault(); openLightbox(galleryData, +el.dataset.lb); }
  }));

  /* ---------- FAQ accordion ---------- */
  $$('.faq-item').forEach(it => {
    const q = $('.faq-q', it), a = $('.faq-a', it);
    q.addEventListener('click', () => {
      const open = !it.classList.contains('open');
      $$('.faq-item.open').forEach(o => { o.classList.remove('open'); $('.faq-a', o).style.maxHeight = 0; });
      if (open) { it.classList.add('open'); a.style.maxHeight = a.scrollHeight + 'px'; }
    });
  });

  /* ---------- review slider ---------- */
  const slides = $$('.slide');
  if (slides.length) {
    const dotsBox = $('.dots'); let cur = 0, timer;
    slides.forEach((_, i) => { const b = document.createElement('button'); b.setAttribute('aria-label', 'Review ' + (i + 1)); b.onclick = () => { go(i); auto(); }; dotsBox.appendChild(b); });
    function go(i) { cur = (i + slides.length) % slides.length; slides.forEach((s, n) => s.classList.toggle('on', n === cur)); $$('button', dotsBox).forEach((d, n) => d.classList.toggle('on', n === cur)); }
    function auto() { clearInterval(timer); if (!reduce) timer = setInterval(() => go(cur + 1), 5500); }
    go(0); auto();
  }

  /* ---------- table reservation form -> WhatsApp (no backend needed) ---------- */
  const form = $('#reserve-form');
  if (form) {
    const dt = $('#f-date'); if (dt) dt.min = new Date().toISOString().split('T')[0];
    form.addEventListener('submit', e => {
      e.preventDefault();
      const v = n => (form.elements[n]?.value || '').trim();
      const msg = `Hello Prabhas Gari Vindhu! I'd like to reserve a table.%0A` +
        `Name: ${encodeURIComponent(v('name'))}%0APhone: ${encodeURIComponent(v('phone'))}%0A` +
        `Date: ${encodeURIComponent(v('date'))}%0ATime: ${encodeURIComponent(v('time'))}%0AGuests: ${encodeURIComponent(v('guests'))}%0A` +
        `Note: ${encodeURIComponent(v('note'))}`;
      const ok = $('#form-ok'); if (ok) ok.style.display = 'block';
      window.open(`https://wa.me/918096977779?text=${msg}`, '_blank', 'noopener');
    });
  }
})();
