import Link from 'next/link';
import { useApp } from '../pages/_app';
import { calcFinalPrice } from '../lib/store';

export default function ProductCard({ product }) {
  const { addToCart, wishlist, toggleWishlist } = useApp();
  const { id, name, cat, price, discount, sizes, emoji, rating, reviews } = product;
  const finalPrice = calcFinalPrice(price, discount);
  const inWish = wishlist.includes(id);

  function handleAddCart(e) {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, sizes?.[1] || sizes?.[0] || 'M', product.colors?.[0] || 'Black', 1);
  }

  function handleWish(e) {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(id);
  }

  return (
    <Link href={`/product/${id}`} style={cardStyle}>
      {/* Discount badge */}
      {discount > 0 && (
        <div style={badgeStyle}>-{discount}%</div>
      )}

      {/* Wishlist */}
      <button style={{ ...wishBtnStyle, ...(inWish ? wishActiveStyle : {}) }} onClick={handleWish}>
        {inWish ? '♥' : '♡'}
      </button>

      {/* Image area — fabric-pattern placeholder */}
      <div style={imgAreaStyle}>
        <div style={fabricPatternStyle} />
        <div style={emojiStyle}>{emoji || '👕'}</div>
        <div style={hoverOverlayStyle} className="card-hover-overlay" />
      </div>

      {/* Info */}
      <div style={infoStyle}>
        <div style={catStyle}>{cat}</div>
        <div style={nameStyle}>{name}</div>
        <div style={priceRowStyle}>
          <span style={priceStyle}>₹{finalPrice.toLocaleString()}</span>
          {discount > 0 && (
            <span style={origStyle}>₹{price.toLocaleString()}</span>
          )}
          {discount > 0 && (
            <span style={saveStyle}>Save {discount}%</span>
          )}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
          <div style={ratingStyle}>
            ⭐ {rating} <span style={{ color: 'var(--text3)', marginLeft: 3 }}>({reviews})</span>
          </div>
          <div style={sizesStyle}>
            {(sizes || []).slice(0, 4).map(s => (
              <span key={s} style={sizeDotStyle}>{s}</span>
            ))}
          </div>
        </div>
        <button className="btn btn-gold btn-full" style={{ fontSize: '0.82rem', padding: '0.6rem' }} onClick={handleAddCart}>
          + Add to Bag
        </button>
      </div>

      <style jsx>{`
        a:hover .card-hover-overlay { opacity: 1 !important; }
      `}</style>
    </Link>
  );
}

const cardStyle = {
  position: 'relative',
  background: 'var(--bg-card)',
  border: '1px solid var(--border)',
  borderRadius: 16,
  overflow: 'hidden',
  display: 'block',
  transition: 'all 0.28s cubic-bezier(.22,.68,0,1.1)',
  cursor: 'pointer',
  textDecoration: 'none',
};
const badgeStyle = {
  position: 'absolute', top: 12, left: 12, zIndex: 5,
  background: 'var(--teal)', color: '#0a1f1e',
  fontSize: 11, fontWeight: 800, letterSpacing: '0.04em',
  padding: '3px 10px', borderRadius: 50,
};
const wishBtnStyle = {
  position: 'absolute', top: 12, right: 12, zIndex: 5,
  width: 34, height: 34, borderRadius: '50%',
  background: 'rgba(12,12,14,0.7)',
  border: '1px solid rgba(255,255,255,0.08)',
  color: 'var(--text2)', fontSize: '1rem', cursor: 'pointer',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  backdropFilter: 'blur(8px)', transition: 'all 0.2s',
};
const wishActiveStyle = {
  color: '#f87171',
  background: 'rgba(248,113,113,0.15)',
  borderColor: 'rgba(248,113,113,0.3)',
};
const imgAreaStyle = {
  width: '100%', height: 260,
  position: 'relative',
  overflow: 'hidden',
};
const fabricPatternStyle = {
  position: 'absolute', inset: 0,
  background: `
    linear-gradient(135deg, #18181d 25%, #1e1e25 25%, #1e1e25 50%, #18181d 50%, #18181d 75%, #1e1e25 75%)
  `,
  backgroundSize: '20px 20px',
};
const emojiStyle = {
  position: 'absolute', inset: 0,
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  fontSize: '5rem',
  filter: 'drop-shadow(0 4px 20px rgba(0,0,0,0.5))',
  zIndex: 2,
};
const hoverOverlayStyle = {
  position: 'absolute', inset: 0,
  background: 'linear-gradient(135deg, rgba(200,169,110,0.06), rgba(45,212,191,0.06))',
  opacity: 0, transition: 'opacity 0.3s', zIndex: 3,
};
const infoStyle = { padding: '1.1rem 1.25rem 1.25rem' };
const catStyle = {
  color: 'var(--accent)', fontSize: '0.7rem',
  fontWeight: 700, letterSpacing: '0.15em',
  textTransform: 'uppercase', marginBottom: 4,
};
const nameStyle = {
  fontFamily: "'Cormorant Garamond',serif",
  fontSize: '1.15rem', fontWeight: 600, marginBottom: 8,
  color: 'var(--text)', lineHeight: 1.3,
};
const priceRowStyle = { display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 };
const priceStyle = { color: 'var(--accent2)', fontWeight: 700, fontSize: '1.1rem' };
const origStyle = { color: 'var(--text3)', fontSize: '0.85rem', textDecoration: 'line-through' };
const saveStyle = {
  background: 'rgba(45,212,191,0.12)', color: 'var(--teal)',
  fontSize: '0.72rem', fontWeight: 700, padding: '2px 8px', borderRadius: 50,
};
const ratingStyle = { color: 'var(--accent)', fontSize: '0.8rem', fontWeight: 600 };
const sizesStyle = { display: 'flex', gap: 3 };
const sizeDotStyle = {
  width: 26, height: 26, border: '1px solid var(--border)',
  borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center',
  fontSize: 9, color: 'var(--text3)', fontWeight: 700,
};
