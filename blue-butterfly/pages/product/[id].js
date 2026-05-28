import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Link from 'next/link';
import Layout from '../../components/Layout';
import ProductCard from '../../components/ProductCard';
import { useApp } from '../_app';
import { calcFinalPrice } from '../../lib/store';

const COLOR_MAP = {
  Black: '#111', Obsidian: '#1a1a1f', White: '#f5f5f0', Ivory: '#ede8df',
  Blue: '#2563ff', Sky: '#38bdf8', Navy: '#1e3a8a', Midnight: '#0f172a',
  Red: '#ef4444', Rust: '#c2410c', Green: '#22c55e', Forest: '#166534',
  Grey: '#6b7280', Charcoal: '#374151', Slate: '#475569', Ash: '#9ca3af',
  Olive: '#6b7028', Stone: '#78716c', Mocha: '#6b4226', Sand: '#d4bc8e',
  Lavender: '#a78bfa', Blush: '#f9a8d4', Mint: '#6ee7b7', Burgundy: '#881337',
  Cream: '#fef3c7', Beige: '#d4b896',
};

export default function ProductDetail() {
  const router = useRouter();
  const { id } = router.query;
  const { products, addToCart, wishlist, toggleWishlist, notify } = useApp();
  const [product, setProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(0);
  const [orderDone, setOrderDone] = useState(false);

  useEffect(() => {
    if (id && products.length) {
      const p = products.find(x => x.id === id);
      if (p) {
        setProduct(p);
        setSelectedSize(p.sizes?.[1] || p.sizes?.[0] || 'M');
        setSelectedColor(p.colors?.[0] || 'Black');
        setQty(1);
        setActiveImg(0);
      }
    }
  }, [id, products]);

  if (!product) {
    return (
      <Layout>
        <div style={{ textAlign: 'center', padding: '6rem 2rem', color: 'var(--text3)' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔍</div>
          <p>Product not found.</p>
          <Link href="/shop"><button className="btn btn-gold" style={{ marginTop: '1.5rem' }}>Back to Shop</button></Link>
        </div>
      </Layout>
    );
  }

  const finalPrice = calcFinalPrice(product.price, product.discount);
  const similar = products.filter(p => p.id !== product.id && p.cat === product.cat).slice(0, 4);
  const inWish = wishlist.includes(product.id);

  // Fake gallery frames using emoji + fabric textures
  const frames = [product.emoji, '✨', '🔍', '📦'];

  function handleAddCart() {
    addToCart(product, selectedSize, selectedColor, qty);
  }

  function handleWhatsApp() {
    const msg = `Hello Blue Butterfly! 🦋\n\nI want to order:\n\n*Product:* ${product.name}\n*Category:* ${product.cat}\n*Size:* ${selectedSize}\n*Color:* ${selectedColor}\n*Quantity:* ${qty}\n*Price:* ₹${finalPrice.toLocaleString()} × ${qty} = ₹${(finalPrice * qty).toLocaleString()}\n\nPlease confirm my order. Thank you!`;
    window.open(`https://wa.me/919080873605?text=${encodeURIComponent(msg)}`, '_blank');
    setOrderDone(true);
    setTimeout(() => setOrderDone(false), 5000);
  }

  return (
    <>
      <Head>
        <title>{product.name} — Blue Butterfly</title>
      </Head>
      <Layout>
        <div className="container" style={{ padding: '2.5rem 1.5rem' }}>
          {/* Breadcrumb */}
          <div style={breadcrumbStyle}>
            <Link href="/" style={breadLinkStyle}>Home</Link>
            <span style={{ color: 'var(--text3)', margin: '0 8px' }}>›</span>
            <Link href="/shop" style={breadLinkStyle}>Shop</Link>
            <span style={{ color: 'var(--text3)', margin: '0 8px' }}>›</span>
            <span style={{ color: 'var(--accent)', fontSize: '0.85rem' }}>{product.name}</span>
          </div>

          {/* Main grid */}
          <div style={detailGridStyle}>
            {/* ── IMAGES ── */}
            <div>
              {/* Main image */}
              <div style={mainImgStyle}>
                <div style={mainFabricStyle} />
                <div style={{ fontSize: '7rem', zIndex: 2, position: 'relative', filter: 'drop-shadow(0 8px 30px rgba(0,0,0,0.5))' }}>
                  {frames[activeImg]}
                </div>
                {product.discount > 0 && (
                  <div style={{ position: 'absolute', top: 16, left: 16, background: 'var(--teal)', color: '#0a1a14', fontSize: 12, fontWeight: 800, padding: '4px 12px', borderRadius: 50 }}>
                    -{product.discount}% OFF
                  </div>
                )}
              </div>
              {/* Thumbs */}
              <div style={thumbRowStyle}>
                {frames.map((f, i) => (
                  <div key={i} style={{ ...thumbStyle, ...(activeImg === i ? thumbActiveStyle : {}) }} onClick={() => setActiveImg(i)}>
                    <span style={{ fontSize: '1.6rem' }}>{f}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* ── INFO ── */}
            <div>
              <div style={{ color: 'var(--accent)', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 6 }}>
                {product.cat}
              </div>
              <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 'clamp(1.8rem,3.5vw,2.5rem)', fontWeight: 800, marginBottom: '0.75rem', lineHeight: 1.15 }}>
                {product.name}
              </h1>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: '1.25rem' }}>
                <span style={{ color: '#f0c060', fontSize: '0.95rem' }}>{'⭐'.repeat(5)}</span>
                <span style={{ color: 'var(--accent)', fontWeight: 700 }}>{product.rating}</span>
                <span style={{ color: 'var(--text3)', fontSize: '0.85rem' }}>({product.reviews} reviews)</span>
                <span style={{ color: product.stock > 10 ? 'var(--teal)' : 'var(--red)', fontSize: '0.8rem', fontWeight: 600 }}>
                  • {product.stock > 0 ? `✓ In Stock (${product.stock})` : '✗ Out of Stock'}
                </span>
              </div>

              {/* Price */}
              <div style={priceRowStyle}>
                <span style={priceStyle}>₹{finalPrice.toLocaleString()}</span>
                {product.discount > 0 && (
                  <>
                    <span style={origPriceStyle}>₹{product.price.toLocaleString()}</span>
                    <span style={saveBadgeStyle}>You save ₹{(product.price - finalPrice).toLocaleString()}</span>
                  </>
                )}
              </div>

              <p style={{ color: 'var(--text2)', lineHeight: 1.8, marginBottom: '1.75rem', fontSize: '0.95rem' }}>
                {product.desc}
              </p>

              {/* Sizes */}
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={optLabelStyle}>Select Size</label>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 8 }}>
                  {(product.sizes || []).map(s => (
                    <div
                      key={s}
                      onClick={() => setSelectedSize(s)}
                      style={{ ...sizeOptStyle, ...(selectedSize === s ? sizeActiveStyle : {}) }}
                    >
                      {s}
                    </div>
                  ))}
                </div>
              </div>

              {/* Colors */}
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={optLabelStyle}>Color: <span style={{ color: 'var(--text)', fontWeight: 500, textTransform: 'none', letterSpacing: 0 }}>{selectedColor}</span></label>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 8 }}>
                  {(product.colors || []).map(c => (
                    <div
                      key={c}
                      onClick={() => setSelectedColor(c)}
                      title={c}
                      style={{
                        width: 32, height: 32, borderRadius: '50%',
                        background: COLOR_MAP[c] || '#888',
                        cursor: 'pointer',
                        outline: selectedColor === c ? '2px solid var(--accent)' : '2px solid transparent',
                        outlineOffset: 3,
                        transition: 'outline 0.15s',
                        border: c === 'White' || c === 'Ivory' ? '1px solid rgba(255,255,255,0.2)' : 'none',
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* Qty */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '1.75rem' }}>
                <label style={optLabelStyle}>Quantity</label>
                <div style={qtyCtrlStyle}>
                  <button style={qtyBtnStyle} onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
                  <span style={qtyNumStyle}>{qty}</span>
                  <button style={qtyBtnStyle} onClick={() => setQty(Math.min(product.stock, qty + 1))}>+</button>
                </div>
              </div>

              {/* Actions */}
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
                <button className="btn btn-gold btn-lg" style={{ flex: 1 }} onClick={handleAddCart}>
                  🛍️ Add to Bag
                </button>
                <button className="btn btn-whatsapp btn-lg" style={{ flex: 1 }} onClick={handleWhatsApp}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
                  Order via WhatsApp
                </button>
              </div>

              {/* Wishlist */}
              <button
                style={{ ...wishBtnStyle, ...(inWish ? wishActiveStyle : {}) }}
                onClick={() => toggleWishlist(product.id)}
              >
                {inWish ? '♥ Remove from Wishlist' : '♡ Save to Wishlist'}
              </button>

              {/* Order success */}
              {orderDone && (
                <div style={orderDoneStyle}>
                  ✅ Order sent via WhatsApp! We'll confirm shortly.
                </div>
              )}

              {/* Trust badges */}
              <div style={trustRowStyle}>
                {['✅ Free delivery on ₹999+', '🔄 7-day returns', '🛡️ Quality guaranteed', '🚚 48hr delivery'].map(t => (
                  <div key={t} style={trustItemStyle}>{t}</div>
                ))}
              </div>
            </div>
          </div>

          {/* Similar products */}
          {similar.length > 0 && (
            <div style={{ marginTop: '5rem' }}>
              <div className="tag">👕 Similar Styles</div>
              <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: '2rem', margin: '0.5rem 0 2rem' }}>
                You Might Also Like
              </h2>
              <div style={similarGridStyle}>
                {similar.map(p => <ProductCard key={p.id} product={p} />)}
              </div>
            </div>
          )}
        </div>
      </Layout>
    </>
  );
}

const breadcrumbStyle = { display: 'flex', alignItems: 'center', marginBottom: '2rem' };
const breadLinkStyle = { color: 'var(--text3)', fontSize: '0.85rem', transition: 'color 0.2s' };
const detailGridStyle = {
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: '4rem',
  alignItems: 'start',
};
const mainImgStyle = {
  width: '100%', height: 480,
  background: 'var(--bg-card)',
  border: '1px solid var(--border)',
  borderRadius: 16,
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  position: 'relative', overflow: 'hidden', marginBottom: '1rem',
};
const mainFabricStyle = {
  position: 'absolute', inset: 0,
  backgroundImage: `
    repeating-linear-gradient(45deg, transparent, transparent 6px, rgba(200,169,110,0.03) 6px, rgba(200,169,110,0.03) 7px),
    repeating-linear-gradient(-45deg, transparent, transparent 6px, rgba(45,212,191,0.02) 6px, rgba(45,212,191,0.02) 7px),
    repeating-linear-gradient(0deg, transparent, transparent 14px, rgba(255,255,255,0.018) 14px, rgba(255,255,255,0.018) 15px),
    repeating-linear-gradient(90deg, transparent, transparent 14px, rgba(255,255,255,0.014) 14px, rgba(255,255,255,0.014) 15px)
  `,
};
const thumbRowStyle = { display: 'flex', gap: 10 };
const thumbStyle = {
  width: 70, height: 70,
  background: 'var(--bg-card)',
  border: '1px solid var(--border)',
  borderRadius: 10,
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  cursor: 'pointer', transition: 'border-color 0.2s', overflow: 'hidden',
};
const thumbActiveStyle = { borderColor: 'var(--accent)' };
const priceRowStyle = { display: 'flex', alignItems: 'center', gap: 12, marginBottom: '1.25rem' };
const priceStyle = { fontFamily: "'Cormorant Garamond',serif", fontSize: '2.25rem', fontWeight: 700, color: 'var(--accent)' };
const origPriceStyle = { fontSize: '1.1rem', color: 'var(--text3)', textDecoration: 'line-through' };
const saveBadgeStyle = { background: 'rgba(45,212,191,0.1)', color: 'var(--teal)', fontSize: '0.82rem', fontWeight: 700, padding: '4px 12px', borderRadius: 50 };
const optLabelStyle = { fontSize: '0.75rem', fontWeight: 700, color: 'var(--text2)', letterSpacing: '0.1em', textTransform: 'uppercase' };
const sizeOptStyle = {
  width: 46, height: 46, border: '1px solid var(--border)',
  borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center',
  fontSize: '0.82rem', fontWeight: 700, cursor: 'pointer', color: 'var(--text2)',
  transition: 'all 0.2s',
};
const sizeActiveStyle = { borderColor: 'var(--accent)', color: 'var(--accent)', background: 'rgba(200,169,110,0.08)' };
const qtyCtrlStyle = { display: 'flex', alignItems: 'center', border: '1px solid var(--border)', borderRadius: 10, overflow: 'hidden' };
const qtyBtnStyle = { background: 'var(--bg-raised)', border: 'none', color: 'var(--text)', width: 38, height: 38, cursor: 'pointer', fontSize: '1.1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' };
const qtyNumStyle = { width: 46, textAlign: 'center', fontWeight: 700, fontSize: '1rem' };
const wishBtnStyle = {
  background: 'transparent', border: '1px solid var(--border)',
  color: 'var(--text2)', padding: '0.6rem 1.25rem',
  borderRadius: 10, cursor: 'pointer', fontSize: '0.875rem',
  fontFamily: "'DM Sans',sans-serif", transition: 'all 0.2s', width: '100%',
};
const wishActiveStyle = { borderColor: 'rgba(248,113,113,0.4)', color: '#f87171', background: 'rgba(248,113,113,0.06)' };
const orderDoneStyle = {
  background: 'rgba(45,212,191,0.1)', border: '1px solid rgba(45,212,191,0.25)',
  color: 'var(--teal)', borderRadius: 10, padding: '0.75rem 1rem',
  fontSize: '0.875rem', marginTop: '1rem', textAlign: 'center',
};
const trustRowStyle = { display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1.5rem' };
const trustItemStyle = { color: 'var(--text3)', fontSize: '0.78rem', background: 'var(--bg-raised)', border: '1px solid var(--border)', padding: '4px 12px', borderRadius: 50 };
const similarGridStyle = { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '1.5rem' };
