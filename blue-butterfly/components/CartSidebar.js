import { useApp } from '../pages/_app';

export default function CartSidebar() {
  const { cart, removeFromCart, clearCart, cartOpen, setCartOpen } = useApp();
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

  function checkoutWhatsApp() {
    if (!cart.length) return;
    const lines = cart.map(i => `• ${i.name} (${i.size}, ${i.color}) × ${i.qty} = ₹${(i.price * i.qty).toLocaleString()}`).join('\n');
    const msg = `Hello Blue Butterfly! 🦋\n\nI want to place an order:\n\n${lines}\n\n*Total: ₹${total.toLocaleString()}*\n\nPlease confirm my order. Thank you!`;
    window.open(`https://wa.me/919080873605?text=${encodeURIComponent(msg)}`, '_blank');
    setCartOpen(false);
  }

  return (
    <>
      {cartOpen && <div style={overlayStyle} onClick={() => setCartOpen(false)} />}
      <aside style={{ ...sidebarStyle, transform: cartOpen ? 'translateX(0)' : 'translateX(100%)' }}>
        <div style={headerStyle}>
          <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: '1.4rem', fontWeight: 700 }}>
            Shopping Bag
          </h3>
          <button style={closeBtnStyle} onClick={() => setCartOpen(false)}>✕</button>
        </div>

        <div style={itemsStyle}>
          {cart.length === 0 ? (
            <div style={emptyStyle}>
              <div style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>🛍️</div>
              <p style={{ color: 'var(--text3)', fontSize: '0.95rem' }}>Your bag is empty</p>
              <button className="btn btn-gold" style={{ marginTop: '1.25rem' }} onClick={() => setCartOpen(false)}>
                Browse Collection
              </button>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.key} style={cartItemStyle}>
                <div style={itemImgStyle}>{item.emoji}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: 3 }}>{item.name}</div>
                  <div style={{ color: 'var(--text3)', fontSize: '0.78rem', marginBottom: 5 }}>
                    {item.size} &bull; {item.color} &bull; Qty: {item.qty}
                  </div>
                  <div style={{ color: 'var(--accent)', fontWeight: 700, fontSize: '0.95rem' }}>
                    ₹{(item.price * item.qty).toLocaleString()}
                  </div>
                </div>
                <button style={removeStyle} onClick={() => removeFromCart(item.key)}>🗑</button>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div style={footerStyle}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <span style={{ color: 'var(--text2)', fontSize: '0.875rem' }}>Total</span>
              <span style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: '1.75rem', fontWeight: 700, color: 'var(--accent)' }}>
                ₹{total.toLocaleString()}
              </span>
            </div>
            <button className="btn btn-whatsapp btn-full btn-lg" style={{ marginBottom: '0.75rem' }} onClick={checkoutWhatsApp}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
              Order via WhatsApp
            </button>
            <button className="btn btn-outline btn-full" onClick={() => { clearCart(); }}>
              Clear Bag
            </button>
          </div>
        )}
      </aside>
    </>
  );
}

const overlayStyle = {
  position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)',
  backdropFilter: 'blur(4px)', zIndex: 900,
};
const sidebarStyle = {
  position: 'fixed', top: 0, right: 0, bottom: 0,
  width: 420, maxWidth: '100vw',
  background: 'var(--bg-card)',
  borderLeft: '1px solid var(--border)',
  zIndex: 1000,
  transition: 'transform 0.35s cubic-bezier(.22,.68,0,1.05)',
  display: 'flex', flexDirection: 'column',
};
const headerStyle = {
  padding: '1.25rem 1.5rem',
  borderBottom: '1px solid var(--border)',
  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
};
const closeBtnStyle = {
  background: 'rgba(255,255,255,0.05)',
  border: '1px solid var(--border)',
  color: 'var(--text2)', width: 36, height: 36,
  borderRadius: 8, cursor: 'pointer', fontSize: '0.95rem',
};
const itemsStyle = { flex: 1, overflowY: 'auto', padding: '1rem 1.5rem' };
const emptyStyle = { textAlign: 'center', padding: '3rem 1rem' };
const cartItemStyle = {
  background: 'var(--bg-raised)',
  border: '1px solid var(--border)',
  borderRadius: 12, padding: '0.9rem',
  marginBottom: '0.75rem',
  display: 'flex', gap: 12, alignItems: 'center',
};
const itemImgStyle = {
  width: 64, height: 64, borderRadius: 10,
  background: 'var(--bg-hover)',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  fontSize: '1.8rem', flexShrink: 0,
};
const removeStyle = {
  background: 'none', border: 'none', cursor: 'pointer',
  fontSize: '1rem', opacity: 0.5, transition: 'opacity 0.2s',
};
const footerStyle = {
  padding: '1.25rem 1.5rem',
  borderTop: '1px solid var(--border)',
};
