/**
 * A2B Exports — Product Data & App State
 * Central data store for all products, categories, and cart state
 */

/* ── Product Catalog ── */
const PRODUCTS = [
  {
    id: 1,
    name: "Premium Saffron — Kashmir Grade A+",
    category: "Spices",
    categorySlug: "spices",
    price: 4999,
    originalPrice: 6499,
    discount: 23,
    rating: 4.9,
    reviews: 312,
    image: "assets/images/product_spices.png",
    gallery: ["assets/images/product_spices.png"],
    badge: "Best Seller",
    badgeType: "gold",
    inStock: true,
    weight: "50g",
    origin: "Kashmir, India",
    description: "Sourced directly from the pristine fields of Kashmir, our Grade A+ saffron threads carry an intense aroma and rich crimson colour. Ideal for culinary masterpieces and premium gifting.",
    specs: [
      { label: "Origin", value: "Kashmir" },
      { label: "Grade", value: "A+ Premium" },
      { label: "Net Weight", value: "50g" },
      { label: "Shelf Life", value: "24 months" },
    ],
    tags: ["spices", "premium", "bestseller"],
    featured: true,
  },
  {
    id: 2,
    name: "Pure Darjeeling First Flush Tea",
    category: "Teas",
    categorySlug: "teas",
    price: 1299,
    originalPrice: 1799,
    discount: 28,
    rating: 4.8,
    reviews: 204,
    image: "assets/images/product_tea.png",
    gallery: ["assets/images/product_tea.png"],
    badge: "New",
    badgeType: "success",
    inStock: true,
    weight: "250g",
    origin: "Darjeeling, West Bengal",
    description: "First flush Darjeeling tea harvested between March-April. Known as the 'Champagne of Teas', this batch offers a delicate muscatel flavour with a light golden liquor.",
    specs: [
      { label: "Origin", value: "Darjeeling" },
      { label: "Flush", value: "First (Spring)" },
      { label: "Net Weight", value: "250g" },
      { label: "Shelf Life", value: "18 months" },
    ],
    tags: ["teas", "premium"],
    featured: true,
  },
  {
    id: 3,
    name: "Handwoven Banarasi Silk Saree",
    category: "Textiles",
    categorySlug: "textiles",
    price: 18999,
    originalPrice: 24999,
    discount: 24,
    rating: 4.7,
    reviews: 87,
    image: "assets/images/product_textiles.png",
    gallery: ["assets/images/product_textiles.png"],
    badge: "Exclusive",
    badgeType: "gold",
    inStock: true,
    weight: "600g",
    origin: "Varanasi, Uttar Pradesh",
    description: "A masterpiece of Indian craftsmanship — this pure silk Banarasi saree features intricate zari gold weaving. Each piece takes 3–4 weeks to complete on a handloom.",
    specs: [
      { label: "Material", value: "Pure Silk" },
      { label: "Weave", value: "Banarasi Zari" },
      { label: "Length", value: "6.3 metres" },
      { label: "Origin", value: "Varanasi" },
    ],
    tags: ["textiles", "premium", "exclusive"],
    featured: true,
  },
  {
    id: 4,
    name: "Traditional Brass Peacock Lamp",
    category: "Handicrafts",
    categorySlug: "handicrafts",
    price: 3499,
    originalPrice: 4299,
    discount: 19,
    rating: 4.6,
    reviews: 156,
    image: "assets/images/product_handicrafts.png",
    gallery: ["assets/images/product_handicrafts.png"],
    badge: "Handmade",
    badgeType: "gold",
    inStock: true,
    weight: "1.2kg",
    origin: "Moradabad, Uttar Pradesh",
    description: "Hand-engraved brass peacock lamp crafted in the tradition of Moradabad's famous metalwork. Ideal as a home décor centrepiece or premium export gift.",
    specs: [
      { label: "Material", value: "Pure Brass" },
      { label: "Finish", value: "Hand-engraved" },
      { label: "Height", value: "38 cm" },
      { label: "Weight", value: "1.2 kg" },
    ],
    tags: ["handicrafts", "homedecor"],
    featured: false,
  },
  {
    id: 5,
    name: "Polki Kundan Choker Necklace Set",
    category: "Jewelry",
    categorySlug: "jewelry",
    price: 12499,
    originalPrice: 15999,
    discount: 22,
    rating: 4.9,
    reviews: 63,
    image: "assets/images/product_jewelry.png",
    gallery: ["assets/images/product_jewelry.png"],
    badge: "Premium",
    badgeType: "gold",
    inStock: true,
    weight: "85g",
    origin: "Jaipur, Rajasthan",
    description: "Exquisite Polki Kundan choker set with matching earrings and maang tikka. Set in unrefined diamonds and natural gemstones by Jaipur's finest artisans.",
    specs: [
      { label: "Material", value: "Polki Kundan" },
      { label: "Stone", value: "Natural Gems" },
      { label: "Set Includes", value: "3 pieces" },
      { label: "Origin", value: "Jaipur" },
    ],
    tags: ["jewelry", "premium", "exclusive"],
    featured: true,
  },
  {
    id: 6,
    name: "Full-Grain Leather Executive Bag",
    category: "Leather Goods",
    categorySlug: "leather",
    price: 7999,
    originalPrice: 10999,
    discount: 27,
    rating: 4.7,
    reviews: 142,
    image: "assets/images/product_leather.png",
    gallery: ["assets/images/product_leather.png"],
    badge: "Export Quality",
    badgeType: "success",
    inStock: true,
    weight: "900g",
    origin: "Chennai, Tamil Nadu",
    description: "Premium full-grain vegetable-tanned leather executive bag with solid brass hardware. Features padded laptop compartment, organiser pockets, and hand-stitched detailing.",
    specs: [
      { label: "Material", value: "Full-Grain Leather" },
      { label: "Tanning", value: "Vegetable" },
      { label: "Dimensions", value: "40 × 30 × 12 cm" },
      { label: "Laptop Fit", value: "Up to 15.6\"" },
    ],
    tags: ["leather", "bags", "bestseller"],
    featured: false,
  },
  {
    id: 7,
    name: "Organic Cold-Pressed Coconut Oil",
    category: "Spices",
    categorySlug: "spices",
    price: 699,
    originalPrice: 899,
    discount: 22,
    rating: 4.5,
    reviews: 389,
    image: "assets/images/product_spices.png",
    gallery: ["assets/images/product_spices.png"],
    badge: "Organic",
    badgeType: "success",
    inStock: true,
    weight: "500ml",
    origin: "Kerala, India",
    description: "USDA-certified organic cold-pressed virgin coconut oil from Kerala. Zero additives, zero refining. Rich in medium-chain fatty acids.",
    specs: [
      { label: "Volume", value: "500ml" },
      { label: "Process", value: "Cold-Pressed" },
      { label: "Certified", value: "USDA Organic" },
      { label: "Origin", value: "Kerala" },
    ],
    tags: ["spices", "organic"],
    featured: false,
  },
  {
    id: 8,
    name: "Assam CTC Premium Breakfast Tea",
    category: "Teas",
    categorySlug: "teas",
    price: 799,
    originalPrice: 999,
    discount: 20,
    rating: 4.6,
    reviews: 521,
    image: "assets/images/product_tea.png",
    gallery: ["assets/images/product_tea.png"],
    badge: "Best Seller",
    badgeType: "gold",
    inStock: true,
    weight: "500g",
    origin: "Assam, India",
    description: "Rich, malty Assam CTC tea — perfect for a strong morning brew. Ideal for chai lovers and the international breakfast tea market.",
    specs: [
      { label: "Type", value: "CTC Black Tea" },
      { label: "Strength", value: "Bold & Malty" },
      { label: "Net Weight", value: "500g" },
      { label: "Origin", value: "Assam" },
    ],
    tags: ["teas"],
    featured: false,
  },
];

/* ── Categories ── */
const CATEGORIES = [
  { slug: "all", name: "All Products", icon: "🌐", count: PRODUCTS.length },
  { slug: "spices", name: "Spices & Oils", icon: "🌶️", count: PRODUCTS.filter(p => p.categorySlug === "spices").length },
  { slug: "teas", name: "Premium Teas", icon: "🍵", count: PRODUCTS.filter(p => p.categorySlug === "teas").length },
  { slug: "textiles", name: "Textiles", icon: "🧵", count: PRODUCTS.filter(p => p.categorySlug === "textiles").length },
  { slug: "handicrafts", name: "Handicrafts", icon: "🏺", count: PRODUCTS.filter(p => p.categorySlug === "handicrafts").length },
  { slug: "jewelry", name: "Jewellery", icon: "💎", count: PRODUCTS.filter(p => p.categorySlug === "jewelry").length },
  { slug: "leather", name: "Leather Goods", icon: "👜", count: PRODUCTS.filter(p => p.categorySlug === "leather").length },
];

/* ── Cart State ── */
const Cart = {
  items: JSON.parse(localStorage.getItem('a2b_cart') || '[]'),

  save() {
    localStorage.setItem('a2b_cart', JSON.stringify(this.items));
    this.updateUI();
  },

  add(productId, qty = 1) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;
    const existing = this.items.find(i => i.id === productId);
    if (existing) {
      existing.qty = Math.min(existing.qty + qty, 10);
    } else {
      this.items.push({ ...product, qty });
    }
    this.save();
    showToast(`"${product.name.split('—')[0].trim()}" added to cart`, 'success');
  },

  remove(productId) {
    this.items = this.items.filter(i => i.id !== productId);
    this.save();
  },

  updateQty(productId, qty) {
    const item = this.items.find(i => i.id === productId);
    if (!item) return;
    if (qty <= 0) { this.remove(productId); return; }
    item.qty = Math.min(qty, 10);
    this.save();
  },

  clear() {
    this.items = [];
    this.save();
  },

  get count() {
    return this.items.reduce((sum, i) => sum + i.qty, 0);
  },

  get subtotal() {
    return this.items.reduce((sum, i) => sum + (i.price * i.qty), 0);
  },

  get shipping() {
    return this.subtotal >= 2000 ? 0 : 199;
  },

  get tax() {
    return Math.round(this.subtotal * 0.18);
  },

  get total() {
    return this.subtotal + this.shipping + this.tax;
  },

  updateUI() {
    // Update cart badge count
    document.querySelectorAll('.cart-count').forEach(el => {
      el.textContent = this.count;
      el.style.display = this.count > 0 ? 'flex' : 'none';
    });
    renderCartItems();
    renderCartSummary();
  }
};

/* ── Wishlist State ── */
const Wishlist = {
  items: JSON.parse(localStorage.getItem('a2b_wishlist') || '[]'),

  save() {
    localStorage.setItem('a2b_wishlist', JSON.stringify(this.items));
  },

  toggle(productId) {
    if (this.has(productId)) {
      this.items = this.items.filter(id => id !== productId);
      showToast('Removed from wishlist', 'info');
    } else {
      this.items.push(productId);
      showToast('Added to wishlist ❤️', 'success');
    }
    this.save();
    document.querySelectorAll(`[data-wishlist="${productId}"]`).forEach(btn => {
      btn.classList.toggle('active', this.has(productId));
      btn.innerHTML = this.has(productId) ? '❤️' : '🤍';
    });
  },

  has(productId) {
    return this.items.includes(productId);
  }
};

/* ── Toast Notifications ── */
function showToast(message, type = 'info') {
  const icons = { success: '✅', error: '❌', info: 'ℹ️' };
  const container = document.querySelector('.toast-container') || (() => {
    const c = document.createElement('div');
    c.className = 'toast-container';
    document.body.appendChild(c);
    return c;
  })();

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span class="toast-icon">${icons[type]}</span><span class="toast-msg">${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('out');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

/* ── Format Currency ── */
function formatINR(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount);
}

/* ── Star Rating HTML ── */
function renderStars(rating) {
  return Array.from({ length: 5 }, (_, i) => {
    if (i < Math.floor(rating)) return `<span class="star">★</span>`;
    if (i < rating) return `<span class="star">½</span>`;
    return `<span class="star empty">★</span>`;
  }).join('');
}

/* ── Cart Item Render ── */
function renderCartItems() {
  const cartItemsEl = document.querySelector('.cart-items');
  if (!cartItemsEl) return;

  if (Cart.items.length === 0) {
    cartItemsEl.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty-icon">🛒</div>
        <p class="cart-empty-text">Your cart is empty</p>
        <a href="products.html" class="btn btn-outline btn-sm" onclick="closeCart()">Shop Now</a>
      </div>`;
    return;
  }

  cartItemsEl.innerHTML = Cart.items.map(item => `
    <div class="cart-item" data-id="${item.id}">
      <img class="cart-item-img" src="${item.image}" alt="${item.name}" loading="lazy">
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name.split('—')[0].trim()}</div>
        <div class="cart-item-cat">${item.category}</div>
        <div class="cart-item-bottom">
          <div class="cart-item-price">${formatINR(item.price * item.qty)}</div>
          <div class="cart-qty">
            <button class="qty-btn" onclick="Cart.updateQty(${item.id}, ${item.qty - 1})">−</button>
            <span class="qty-num">${item.qty}</span>
            <button class="qty-btn" onclick="Cart.updateQty(${item.id}, ${item.qty + 1})">+</button>
          </div>
        </div>
      </div>
      <button class="cart-remove-btn" onclick="Cart.remove(${item.id})" title="Remove">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M18 6L6 18M6 6l12 12"/>
        </svg>
      </button>
    </div>`).join('');
}

function renderCartSummary() {
  const els = {
    subtotal: document.querySelectorAll('.cart-subtotal'),
    shipping: document.querySelectorAll('.cart-shipping'),
    tax: document.querySelectorAll('.cart-tax'),
    total: document.querySelectorAll('.cart-total'),
  };
  const fmt = (sel, val) => sel.forEach(el => el && (el.textContent = val));
  fmt(els.subtotal, formatINR(Cart.subtotal));
  fmt(els.shipping, Cart.shipping === 0 ? 'FREE' : formatINR(Cart.shipping));
  fmt(els.tax, formatINR(Cart.tax));
  fmt(els.total, formatINR(Cart.total));
}

/* ── Global Cart open/close ── */
function openCart() {
  document.querySelector('.cart-sidebar')?.classList.add('open');
  document.querySelector('.cart-overlay')?.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  document.querySelector('.cart-sidebar')?.classList.remove('open');
  document.querySelector('.cart-overlay')?.classList.remove('open');
  document.body.style.overflow = '';
}
