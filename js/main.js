/**
 * A2B Exports — Main Application Script
 * Handles navigation, animations, search, particles, countdown
 */

/* ══════════════════════════════════════════════
   PAGE LOADER
══════════════════════════════════════════════ */
function dismissLoader() {
  const loader = document.querySelector('.page-loader');
  if (loader) {
    loader.classList.add('hidden');
    document.body.style.overflow = '';
  }
}
// Dismiss on load — with a hard cap of 1.5s for file:// protocol
window.addEventListener('load', () => setTimeout(dismissLoader, 800));
setTimeout(dismissLoader, 1500);

/* ══════════════════════════════════════════════
   NAVBAR
══════════════════════════════════════════════ */
const navbar = document.querySelector('.navbar');
const hamburger = document.querySelector('.hamburger');
const mobileNav = document.querySelector('.mobile-nav');

// Scroll behaviour
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    navbar?.classList.add('scrolled');
    backToTop?.classList.add('show');
  } else {
    navbar?.classList.remove('scrolled');
    backToTop?.classList.remove('show');
  }
});

// Hamburger toggle
hamburger?.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileNav?.classList.toggle('open');
  document.body.style.overflow = mobileNav?.classList.contains('open') ? 'hidden' : '';
});

// Close mobile nav on link click
document.querySelectorAll('.mobile-nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger?.classList.remove('open');
    mobileNav?.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// Active nav link based on current page
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
  const href = link.getAttribute('href');
  if (href && (href === currentPage || (currentPage === '' && href === 'index.html'))) {
    link.classList.add('active');
  }
});

/* ══════════════════════════════════════════════
   CART SIDEBAR
══════════════════════════════════════════════ */
document.querySelectorAll('[data-open-cart]').forEach(btn => {
  btn.addEventListener('click', openCart);
});

document.querySelector('.cart-overlay')?.addEventListener('click', closeCart);
document.querySelector('.cart-close-btn')?.addEventListener('click', closeCart);

// Init cart UI
Cart.updateUI();

/* ══════════════════════════════════════════════
   SEARCH OVERLAY
══════════════════════════════════════════════ */
const searchOverlay = document.querySelector('.search-overlay');
const searchInput = document.querySelector('.search-input');

document.querySelectorAll('[data-open-search]').forEach(btn => {
  btn.addEventListener('click', () => {
    searchOverlay?.classList.add('open');
    document.body.style.overflow = 'hidden';
    setTimeout(() => searchInput?.focus(), 300);
  });
});

document.querySelector('.search-close')?.addEventListener('click', closeSearch);

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeSearch();
    closeCart();
    closeMobileFilter?.();
  }
  if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
    e.preventDefault();
    searchOverlay?.classList.add('open');
    document.body.style.overflow = 'hidden';
    setTimeout(() => searchInput?.focus(), 300);
  }
});

function closeSearch() {
  searchOverlay?.classList.remove('open');
  document.body.style.overflow = '';
}

// Search hint tags
document.querySelectorAll('.search-hint-tag').forEach(tag => {
  tag.addEventListener('click', () => {
    if (searchInput) searchInput.value = tag.textContent;
    searchInput?.focus();
  });
});

// Search form submit
document.querySelector('.search-form')?.addEventListener('submit', e => {
  e.preventDefault();
  const q = searchInput?.value.trim();
  if (q) {
    closeSearch();
    window.location.href = `products.html?search=${encodeURIComponent(q)}`;
  }
});

/* ══════════════════════════════════════════════
   BACK TO TOP
══════════════════════════════════════════════ */
const backToTop = document.querySelector('.back-to-top');
backToTop?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ══════════════════════════════════════════════
   SCROLL REVEAL ANIMATION
══════════════════════════════════════════════ */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ══════════════════════════════════════════════
   HERO PARTICLES
══════════════════════════════════════════════ */
(function initParticles() {
  const container = document.querySelector('.hero-particles');
  if (!container) return;
  const count = window.innerWidth < 768 ? 15 : 30;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.cssText = `
      left: ${Math.random() * 100}%;
      width: ${Math.random() * 3 + 1}px;
      height: ${Math.random() * 3 + 1}px;
      animation-duration: ${Math.random() * 8 + 6}s;
      animation-delay: ${Math.random() * 8}s;
    `;
    container.appendChild(p);
  }
})();

/* ══════════════════════════════════════════════
   COUNTDOWN TIMER
══════════════════════════════════════════════ */
(function initCountdown() {
  const endDate = new Date();
  endDate.setHours(endDate.getHours() + 47, endDate.getMinutes() + 23, endDate.getSeconds() + 10);

  function update() {
    const now = new Date();
    const diff = endDate - now;
    if (diff <= 0) return;

    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    const d = Math.floor(h / 24);
    const hrs = h % 24;

    const el = id => document.getElementById(id);
    if (el('cd-days'))    el('cd-days').textContent    = String(d).padStart(2, '0');
    if (el('cd-hours'))   el('cd-hours').textContent   = String(hrs).padStart(2, '0');
    if (el('cd-minutes')) el('cd-minutes').textContent = String(m).padStart(2, '0');
    if (el('cd-seconds')) el('cd-seconds').textContent = String(s).padStart(2, '0');
  }
  update();
  setInterval(update, 1000);
})();

/* ══════════════════════════════════════════════
   ANIMATED COUNTER (HERO STATS)
══════════════════════════════════════════════ */
function animateCounter(el, target, duration = 2000) {
  let start = 0;
  const step = (timestamp) => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target).toLocaleString('en-IN');
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target.toLocaleString('en-IN');
  };
  requestAnimationFrame(step);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.getAttribute('data-target'), 10);
      if (target) animateCounter(el, target);
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('[data-target]').forEach(el => counterObserver.observe(el));

/* ══════════════════════════════════════════════
   PRODUCTS GRID (HOME PAGE)
══════════════════════════════════════════════ */
(function renderHomeProducts() {
  const grid = document.getElementById('home-products-grid');
  if (!grid) return;

  const featured = PRODUCTS.filter(p => p.featured).slice(0, 8);

  grid.innerHTML = featured.map((p, i) => `
    <div class="product-card reveal animate-delay-${(i % 4) + 1}" style="animation-delay:${i * 0.1}s">
      <div class="product-img-wrap">
        <img src="${p.image}" alt="${p.name}" loading="lazy">
        <div class="product-badges">
          <span class="badge badge-${p.badgeType}">${p.badge}</span>
          ${p.discount ? `<span class="badge badge-error">−${p.discount}%</span>` : ''}
        </div>
        <div class="product-actions-overlay">
          <button class="product-action-btn" onclick="Cart.add(${p.id})">🛒 Add to Cart</button>
          <button class="product-action-btn btn-sm" onclick="window.location.href='product-detail.html?id=${p.id}'">👁 View</button>
          <button class="product-action-btn wishlist-btn ${Wishlist.has(p.id) ? 'active' : ''}"
            data-wishlist="${p.id}"
            onclick="Wishlist.toggle(${p.id})">
            ${Wishlist.has(p.id) ? '❤️' : '🤍'}
          </button>
        </div>
      </div>
      <div class="product-info">
        <div class="product-category">${p.category}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-rating">
          <div class="stars">${renderStars(p.rating)}</div>
          <span class="rating-count">(${p.reviews})</span>
        </div>
        <div class="product-price-row">
          <div class="product-price">
            <span class="price-current">${formatINR(p.price)}</span>
            ${p.originalPrice ? `<span class="price-original">${formatINR(p.originalPrice)}</span>` : ''}
          </div>
          <button class="add-to-cart-btn" onclick="Cart.add(${p.id})" title="Add to cart">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 01-8 0"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  `).join('');

  // Re-observe new elements
  grid.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
})();

/* ══════════════════════════════════════════════
   CATEGORY CARDS (HOME)
══════════════════════════════════════════════ */
(function renderHomeCategories() {
  const grid = document.getElementById('categories-grid');
  if (!grid) return;

  grid.innerHTML = CATEGORIES.filter(c => c.slug !== 'all').map(c => `
    <div class="category-card reveal" onclick="window.location.href='products.html?category=${c.slug}'">
      <div class="category-icon">${c.icon}</div>
      <div class="category-name">${c.name}</div>
      <div class="category-count">${c.count} items</div>
    </div>
  `).join('');

  grid.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
})();

/* ══════════════════════════════════════════════
   NEWSLETTER FORM
══════════════════════════════════════════════ */
document.querySelector('.newsletter-form')?.addEventListener('submit', e => {
  e.preventDefault();
  const input = e.target.querySelector('.newsletter-input');
  if (!input?.value) return;
  showToast('🎉 Subscribed successfully! Welcome to A2B Exports.', 'success');
  input.value = '';
});

/* ══════════════════════════════════════════════
   FILTER TABS (HOME PRODUCTS)
══════════════════════════════════════════════ */
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const cat = btn.getAttribute('data-filter');
    filterHomeProducts(cat);
  });
});

function filterHomeProducts(category) {
  const grid = document.getElementById('home-products-grid');
  if (!grid) return;
  const cards = grid.querySelectorAll('.product-card');
  cards.forEach(card => {
    if (category === 'all' || card.querySelector('.product-category')?.textContent === category) {
      card.style.display = '';
    } else {
      card.style.display = 'none';
    }
  });
}
