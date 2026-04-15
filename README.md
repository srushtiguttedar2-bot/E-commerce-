# A2B Exports — Premium Indian E-Commerce Website

A fully responsive, premium e-commerce website for A2B Exports, built with vanilla HTML, CSS & JavaScript.

## 🚀 Pages

| Page | File | Description |
|------|------|-------------|
| Homepage | `index.html` | Hero, marquee, categories, featured products, countdown sale, features, testimonials, newsletter, footer |
| Product Catalog | `products.html` | Full catalog with sidebar filters, mobile filter drawer, sort, search |
| Product Detail | `product-detail.html?id=1` | Gallery, specs, qty selector, add to cart, related products |
| Checkout | `checkout.html` | Contact, shipping address, payment (Card/UPI/Net Banking/COD), order summary, order success |

## 📁 Structure

```
E-commerce-/
├── index.html
├── products.html
├── product-detail.html
├── checkout.html
├── css/
│   └── style.css          # All styles (mobile-first, 1400+ lines)
├── js/
│   ├── data.js            # Product data, Cart & Wishlist state
│   └── main.js            # Navigation, animations, search, particles
└── assets/
    └── images/            # AI-generated product & hero images
```

## ✨ Features

- **Mobile-first responsive** design (works on all screen sizes)
- Dark navy + gold premium aesthetic
- Animated hero with floating particles
- Scrolling marquee ticker
- Category cards with hover effects
- Product grid with filter tabs (all pages)
- **Cart sidebar** with add/remove/quantity controls (persisted in localStorage)
- **Wishlist** (persisted in localStorage)
- **Checkout** with Card / UPI / Net Banking / COD payment panels
- Coupon code support (`A2B10` for 10% off)
- Order success screen
- Countdown sale timer
- Animated stats counters
- Search overlay (Ctrl+K)
- Toast notifications
- Scroll-reveal animations
- Back-to-top button
- Page loader animation

## 🎨 Tech Stack

- **HTML5** — semantic, accessible markup
- **Vanilla CSS** — CSS custom properties, mobile-first, no frameworks
- **Vanilla JavaScript** — no dependencies

## 🖥️ Running Locally

Simply open `index.html` in your browser, or use Live Server (VS Code extension) for the best experience.