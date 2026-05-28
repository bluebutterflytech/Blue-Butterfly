// lib/store.js — client-side state management via localStorage

export const DEFAULT_PRODUCTS = [
  {
    id: 'p1', name: 'Obsidian Oversized Tee', cat: 'T-Shirt', price: 999, discount: 15,
    stock: 50, colors: ['Obsidian', 'Ivory', 'Slate'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    desc: 'Ultra-premium 240gsm cotton with a relaxed drop-shoulder silhouette. Preshrunk, enzyme-washed for a buttery soft finish. The kind of tee you reach for every single day.',
    emoji: '🖤', rating: 4.9, reviews: 214, featured: true, trending: true,
  },
  {
    id: 'p2', name: 'Blue Butterfly Signature Hoodie', cat: 'Hoodie', price: 1899, discount: 10,
    stock: 35, colors: ['Midnight', 'Charcoal', 'Forest'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    desc: 'Our signature piece. 380gsm French terry fleece with embroidered butterfly crest on chest. Kangaroo pocket, ribbed cuffs and hem. The hoodie that defines the brand.',
    emoji: '🦋', rating: 5.0, reviews: 189, featured: true, trending: false,
  },
  {
    id: 'p3', name: 'Vintage Wash Graphic Tee', cat: 'T-Shirt', price: 799, discount: 20,
    stock: 80, colors: ['Sand', 'Ash', 'Rust'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    desc: 'Screen-printed artwork on acid-washed cotton. Each piece has a unique worn-in character. Slightly boxy fit, raw hem detail. Art you can wear.',
    emoji: '🎨', rating: 4.7, reviews: 312, featured: true, trending: true,
  },
  {
    id: 'p4', name: 'Linen Blend Dress Shirt', cat: 'Shirt', price: 1399, discount: 0,
    stock: 45, colors: ['White', 'Sky', 'Stone'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    desc: 'Italian linen-cotton blend. Slim fit with mother-of-pearl buttons. Perfect for the boundary between formal and relaxed — effortlessly elegant.',
    emoji: '👔', rating: 4.6, reviews: 94, featured: false, trending: false,
  },
  {
    id: 'p5', name: 'Tactical Cargo Jogger', cat: 'Pants', price: 1599, discount: 25,
    stock: 30, colors: ['Black', 'Olive', 'Mocha'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    desc: 'Heavyweight twill cargo with six utility pockets. Tapered jogger cut with elastic ankle cuffs. Street-meets-utility in the most premium way.',
    emoji: '👖', rating: 4.5, reviews: 77, featured: false, trending: true,
  },
  {
    id: 'p6', name: 'Cloud Drop-Shoulder Tee', cat: 'T-Shirt', price: 899, discount: 10,
    stock: 60, colors: ['Lavender', 'Blush', 'Mint', 'Ivory'],
    sizes: ['S', 'M', 'L', 'XL'],
    desc: 'Our softest tee yet — 200gsm combed cotton with a cloud-like hand feel. Extreme drop shoulder, cropped boxy fit. Pastel colorways for contrast against dark outfits.',
    emoji: '☁️', rating: 4.8, reviews: 203, featured: true, trending: true,
  },
  {
    id: 'p7', name: 'Matte Bomber Jacket', cat: 'Jacket', price: 3299, discount: 15,
    stock: 20, colors: ['Black', 'Olive', 'Navy'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    desc: 'Matte satin outer shell with contrast ribbing. Quilted lining for warmth. Embroidered butterfly detail on left chest. Statement outerwear that commands attention.',
    emoji: '🧥', rating: 4.9, reviews: 58, featured: true, trending: false,
  },
  {
    id: 'p8', name: 'Zip-Up Graphic Hoodie', cat: 'Hoodie', price: 2299, discount: 0,
    stock: 25, colors: ['Charcoal', 'Black', 'Burgundy'],
    sizes: ['M', 'L', 'XL', 'XXL'],
    desc: 'Full-zip fleece hoodie with all-over graphic print. YKK zipper, fleece-lined hood, split kangaroo pocket. The ultimate layer for cold-weather street style.',
    emoji: '🤐', rating: 4.7, reviews: 91, featured: false, trending: false,
  },
];

export function getProducts() {
  if (typeof window === 'undefined') return DEFAULT_PRODUCTS;
  try {
    const stored = localStorage.getItem('bb_products');
    return stored ? JSON.parse(stored) : DEFAULT_PRODUCTS;
  } catch { return DEFAULT_PRODUCTS; }
}

export function saveProducts(products) {
  if (typeof window === 'undefined') return;
  localStorage.setItem('bb_products', JSON.stringify(products));
}

export function getCart() {
  if (typeof window === 'undefined') return [];
  try { return JSON.parse(localStorage.getItem('bb_cart') || '[]'); } catch { return []; }
}

export function saveCart(cart) {
  if (typeof window === 'undefined') return;
  localStorage.setItem('bb_cart', JSON.stringify(cart));
}

export function getWishlist() {
  if (typeof window === 'undefined') return [];
  try { return JSON.parse(localStorage.getItem('bb_wishlist') || '[]'); } catch { return []; }
}

export function saveWishlist(wl) {
  if (typeof window === 'undefined') return;
  localStorage.setItem('bb_wishlist', JSON.stringify(wl));
}

export function calcFinalPrice(price, discount) {
  return discount ? Math.round(price * (1 - discount / 100)) : price;
}
