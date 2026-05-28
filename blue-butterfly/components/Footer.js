import Link from 'next/link';

const ButterflyLogo = () => (
  <svg width="32" height="32" viewBox="0 0 40 40" fill="none">
    <path d="M20 20 C10 8, 0 13, 3 20 C0 27, 10 32, 20 20Z" fill="#c8a96e" opacity="0.9"/>
    <path d="M20 20 C30 8, 40 13, 37 20 C40 27, 30 32, 20 20Z" fill="#e8c98a" opacity="0.85"/>
    <path d="M20 20 C13 29, 7 39, 13 39 C16 39, 19 37, 20 20Z" fill="#2dd4bf" opacity="0.85"/>
    <path d="M20 20 C27 29, 33 39, 27 39 C24 39, 21 37, 20 20Z" fill="#2dd4bf" opacity="0.7"/>
    <circle cx="20" cy="18" r="2.5" fill="#f2ede8"/>
    <line x1="20" y1="18" x2="20" y2="37" stroke="#5a5450" strokeWidth="1.5"/>
  </svg>
);

export default function Footer() {
  return (
    <footer style={footerStyle}>
      {/* Fabric line divider */}
      <div style={dividerStyle} />

      <div className="container">
        <div style={gridStyle}>
          {/* Brand */}
          <div>
            <Link href="/" style={logoStyle}>
              <ButterflyLogo />
              <span style={logoTextStyle}>Blue Butterfly</span>
            </Link>
            <p style={descStyle}>
              Premium fashion crafted for the modern generation. Quality fabrics, timeless silhouettes, and designs that speak before you do.
            </p>
            <div style={socialRowStyle}>
              {['📘','📸','🐦','▶️','📌'].map((icon, i) => (
                <div key={i} style={socialBtnStyle}>{icon}</div>
              ))}
            </div>
          </div>

          {/* Shop */}
          <div>
            <h5 style={colHeadStyle}>Shop</h5>
            <ul style={listStyle}>
              {['T-Shirts','Hoodies','Shirts','Pants','Jackets'].map(c => (
                <li key={c}><Link href={`/shop?cat=${c.replace(/s$/,'')}`} style={linkStyle}>{c}</Link></li>
              ))}
              <li><Link href="/shop" style={linkStyle}>All Products</Link></li>
            </ul>
          </div>

          {/* Help */}
          <div>
            <h5 style={colHeadStyle}>Help</h5>
            <ul style={listStyle}>
              {['Size Guide','Track Order','Returns & Exchange','FAQs','Shipping Info'].map(l => (
                <li key={l}><a href="#" style={linkStyle}>{l}</a></li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h5 style={colHeadStyle}>Contact</h5>
            <ul style={listStyle}>
              <li>
                <a href="https://wa.me/919080873605" target="_blank" rel="noreferrer" style={linkStyle}>
                  💬 +91 9080873605
                </a>
              </li>
              <li>
                <a href="mailto:bluebutterflytechofficial@gmail.com" style={linkStyle}>
                  📧 Email Us
                </a>
              </li>
              <li><span style={linkStyle}>📍 Chennai, Tamil Nadu</span></li>
              <li><span style={linkStyle}>🕐 Mon–Sat: 9AM–8PM IST</span></li>
            </ul>
            <a href="https://wa.me/919080873605" target="_blank" rel="noreferrer">
              <button className="btn btn-whatsapp" style={{ marginTop: '1.25rem', width: '100%', justifyContent: 'center', fontSize: '0.82rem' }}>
                💬 Chat on WhatsApp
              </button>
            </a>
          </div>
        </div>

        <div style={bottomStyle}>
          <span>© 2025 Blue Butterfly. All rights reserved.</span>
          <span style={{ color: 'var(--text3)' }}>Crafted with 🦋 for fashion lovers</span>
        </div>
      </div>
    </footer>
  );
}

const footerStyle = {
  background: 'var(--bg-card)',
  paddingTop: '4rem',
  marginTop: '4rem',
  position: 'relative',
};
const dividerStyle = {
  height: 3,
  background: 'linear-gradient(90deg, transparent, var(--accent), var(--teal), var(--accent), transparent)',
  marginBottom: 0,
};
const gridStyle = {
  display: 'grid',
  gridTemplateColumns: '2fr 1fr 1fr 1.4fr',
  gap: '3rem',
  padding: '3.5rem 0 3rem',
};
const logoStyle = { display: 'flex', alignItems: 'center', gap: 10, marginBottom: '1rem' };
const logoTextStyle = {
  fontFamily: "'Cormorant Garamond',serif",
  fontSize: '1.3rem', fontWeight: 700,
  background: 'linear-gradient(135deg, #e8c98a, #c8a96e)',
  WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
};
const descStyle = {
  color: 'var(--text3)', fontSize: '0.875rem', lineHeight: 1.75, marginBottom: '1.5rem',
};
const socialRowStyle = { display: 'flex', gap: 8 };
const socialBtnStyle = {
  width: 36, height: 36,
  background: 'var(--bg-raised)',
  border: '1px solid var(--border)',
  borderRadius: 9,
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  fontSize: '0.85rem', cursor: 'pointer',
  transition: 'border-color 0.2s',
};
const colHeadStyle = {
  fontFamily: "'Cormorant Garamond',serif",
  fontWeight: 700, fontSize: '1rem',
  color: 'var(--accent2)', marginBottom: '1rem',
  letterSpacing: '0.04em',
};
const listStyle = { listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.55rem' };
const linkStyle = { color: 'var(--text3)', fontSize: '0.85rem', transition: 'color 0.2s', cursor: 'pointer' };
const bottomStyle = {
  borderTop: '1px solid var(--border)',
  padding: '1.5rem 0',
  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
  color: 'var(--text3)', fontSize: '0.8rem', flexWrap: 'wrap', gap: '0.5rem',
};
