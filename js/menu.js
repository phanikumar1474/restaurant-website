/* MENU PAGE — grouped, filterable, searchable, sortable, animated */
(function () {
  const grid = document.getElementById('menu-items-grid');
  if (!grid) return;
  const data = window.menuData;
  const search = document.getElementById('menu-search-input');
  const dietBtns = document.querySelectorAll('.diet-btn');
  const dd = document.getElementById('menu-sort-dd');
  const count = document.getElementById('result-count');
  const tabs = document.querySelectorAll('.category-tab-btn');
  const order = ['soups', 'starters-veg', 'starters-nonveg', 'main-course', 'biryani-pulao', 'tandoori-kebabs', 'rice'];
  const blurb = {
    'soups': 'Warm, comforting bowls to begin the meal.',
    'starters-veg': 'Crisp, spicy and perfectly seasoned vegetarian starters.',
    'starters-nonveg': 'Andhra-style chicken starters — fried, tossed and fiery.',
    'main-course': 'Country-chicken vepudus, ghee roasts, curries and seafood.',
    'biryani-pulao': 'Aromatic dum-cooked biryanis and pulavs.',
    'tandoori-kebabs': 'Clay-tandoor tikkas and kebabs with smoky char.',
    'rice': 'Everyday rice favourites to complete your plate.'
  };
  let cat = 'all', q = '', diet = 'all', sortBy = 'default';
  const num = d => d.displayPrice || parseInt(d.price, 10);

  function card(d, i) {
    return `<div class="gold-card menu-dish-card" style="--d:${Math.min(i, 12) * 0.05}s" data-dish-id="${d.id}">
      <div>
        <div class="menu-dish-top">
          <div style="display:flex;gap:5px">${d.both ? '<div class="veg-badge-box" title="Veg option"><div class="veg-badge-dot"></div></div><div class="nonveg-badge-box" title="Non-veg option"><div class="nonveg-badge-dot"></div></div>' : `<div class="${d.isVeg ? 'veg-badge-box' : 'nonveg-badge-box'}" title="${d.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}"><div class="${d.isVeg ? 'veg-badge-dot' : 'nonveg-badge-dot'}"></div></div>`}</div>
          <div style="display:flex;align-items:center;gap:4px;font-size:.82rem;color:var(--accent)"><span>★</span><b>${d.rating}</b></div>
        </div>
        <h4 class="menu-dish-name">${d.name}</h4>
        <p class="menu-dish-desc">${d.description}</p>
      </div>
      <div class="menu-dish-bottom"><span class="menu-dish-price">₹${d.price}</span><span class="menu-dish-details-btn">Details</span></div>
    </div>`;
  }

  function render() {
    let list = data.filter(d =>
      (cat === 'all' || d.category === cat) &&
      (diet === 'all' || d.both || (diet === 'veg' ? d.isVeg : !d.isVeg)) &&
      (!q || (d.name + ' ' + d.description + ' ' + d.categoryName).toLowerCase().includes(q.toLowerCase())));
    if (sortBy === 'low') list.sort((a, b) => num(a) - num(b));
    if (sortBy === 'high') list.sort((a, b) => num(b) - num(a));
    if (sortBy === 'rating') list.sort((a, b) => b.rating - a.rating);
    count.textContent = `Showing ${list.length} of ${data.length} dishes`;

    if (!list.length) {
      grid.innerHTML = `<div style="text-align:center;padding:60px 20px;border:1px dashed var(--border-beige);background:var(--bg-ivory);border-radius:12px;color:var(--text-muted)">
        <div style="font-size:2rem;color:var(--accent)">🍽️</div><h4 style="color:var(--text-primary);font-size:1.25rem;margin:6px 0">No dishes found</h4>
        <p>${q ? `Nothing matches “${q}”.` : 'Try another category or switch the Veg / Non-Veg filter to All.'}</p></div>`;
      return;
    }
    // grouped by category unless sorting by price/rating (flat list is more useful then)
    if (sortBy === 'default') {
      grid.innerHTML = order.map(c => {
        const items = list.filter(d => d.category === c); if (!items.length) return '';
        return `<section class="menu-group"><h3 class="menu-group-title">${items[0].categoryName}<small>${items.length} dishes</small></h3>
          <p style="color:var(--text-muted);margin:-.6rem 0 1.4rem">${blurb[c]}</p>
          <div class="menu-items-grid">${items.map(card).join('')}</div></section>`;
      }).join('');
    } else {
      grid.innerHTML = `<div class="menu-items-grid">${list.map(card).join('')}</div>`;
    }
  }

  grid.addEventListener('click', e => {
    const c = e.target.closest('.menu-dish-card'); if (!c) return;
    const d = data.find(x => x.id === c.dataset.dishId); if (d) openDishModal(d);
  });
  tabs.forEach(b => b.addEventListener('click', () => {
    tabs.forEach(x => x.classList.remove('active')); b.classList.add('active'); cat = b.dataset.category; render();
    window.scrollTo({ top: document.getElementById('menu-top').offsetTop - 150, behavior: 'smooth' });
  }));
  search.addEventListener('input', e => { q = e.target.value.trim(); render(); });
  dietBtns.forEach(b => b.addEventListener('click', () => {
    dietBtns.forEach(x => x.classList.toggle('active', x === b)); diet = b.dataset.diet; render();
  }));
  const ddBtn = dd.querySelector('.sort-btn');
  ddBtn.addEventListener('click', e => { e.stopPropagation(); const o = dd.classList.toggle('open'); ddBtn.setAttribute('aria-expanded', o); });
  dd.querySelectorAll('li').forEach(li => li.addEventListener('click', () => {
    dd.querySelectorAll('li').forEach(x => x.classList.toggle('on', x === li));
    document.getElementById('sort-label').textContent = li.textContent; sortBy = li.dataset.v;
    dd.classList.remove('open'); ddBtn.setAttribute('aria-expanded', false); render();
  }));
  document.addEventListener('click', () => dd.classList.remove('open'));

  // deep link: menu.html#soups etc.
  const h = location.hash.replace('#', '');
  if (order.includes(h)) { cat = h; tabs.forEach(x => x.classList.toggle('active', x.dataset.category === h)); }
  render();

  // original menu card photos -> lightbox
  document.querySelectorAll('[data-photo]').forEach(p => p.addEventListener('click', () =>
    openLightbox([{ image: p.dataset.photo, title: p.dataset.title, category: 'MENU CARD', description: 'Photo of the printed restaurant menu.' }], 0)));
})();
