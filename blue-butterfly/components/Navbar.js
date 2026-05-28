import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useApp } from '../pages/_app';

const ButterflyLogo = () => (
  <svg width="36" height="36" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M20 20 C10 8, 0 13, 3 20 C0 27, 10 32, 20 20Z" fill="#c8a96e" opacity="0.9"/>
    <path d="M20 20 C30 8, 40 13, 37 20 C40 27, 30 32, 20 20Z" fill="#e8c98a" opacity="0.85"/>
    <path d="M20 20 C13 29, 7 39, 13 39 C16 39, 19 37, 20 20Z" fill="#2dd4bf" opacity="0.85"/>
    <path d="M20 20 C27 29, 33 39, 27 39 C24 39, 21 37, 20 20Z" fill="#2dd4bf" opacity="0.7"/>
    <circle cx="20" cy="18" r="2.5" fill="#f2ede8"/>
    <line x1="20" y1="18" x2="20" y2="37" stroke="#5a5450" strokeWidth="1.5"/>
    <ellipse cx="18.5" cy="13" rx="1.2" ry="4" fill="#c8a96e" transform="rotate(-25 18.5 13)" opacity="0.7"/>
    <ellipse cx="21.5" cy="13" rx="1.2" ry="4" fill="#c8a96e" transform="rotate(25 21.5 13)" opacity="0.7"/>
  </svg>
);

export default function Navbar() {
  const { cart, wishlist, setCartOpen } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const router = useRouter();

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/shop', label: 'Shop' },
    { href: '/shop?cat=T-Shirt', label: 'T-Shirts' },
    { href: '/shop?cat=Hoodie', label: 'Hoodies' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <>
      <nav style={navStyle}>
        <div style={innerStyle}>
          {/* Logo */}
          <Link href="/" style={logoStyle}>
            <ButterflyLogo />
            <span style={logoTextStyle}>Blue Butterfly</span>
          </Link>

          {/* Desktop Links */}
          <ul style={linksStyle}>
            {navLinks.map(l => (
              <li key={l.href}>
                <Link href={l.href} style={{
                  ...linkStyle,
                  color: router.asPath === l.href ? 'var(--accent)' : 'var(--text2)',
                }}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div style={actionsStyle}>
            <Link href="/wishlist" style={iconBtnStyle}>
              <span>♡</span>
              {wishlist.length > 0 && <span style={badgeStyle}>{wishlist.length}</span>}
            </Link>
            <button style={iconBtnStyle} onClick={() => setCartOpen(true)}>
              <span>🛍</span>
              {cartCount > 0 && <span style={badgeStyle}>{cartCount}</span>}
            </button>
            <Link href="/admin" style={{ ...btnGoldSmStyle }}>Admin</Link>
            {/* Hamburger */}
            <button style={hamburgerStyle} onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div style={mobileMenuStyle}>
            {navLinks.map(l => (
              <Link key={l.href} href={l.href} style={mobileLinkStyle} onClick={() => setMobileOpen(false)}>
                {l.label}
              </Link>
            ))}
          </div>
        )}
      </nav>
    </>
  );
}

const navStyle = {
  position: 'fixed', top: 0, left: 0, right: 0, zIndex: 800,
  background: 'rgba(12,12,14,0.92)',
  backdropFilter: 'blur(24px)',
  borderBottom: '1px solid rgba(255,255,255,0.05)',
};
const innerStyle = {
  maxWidth: 1220, margin: '0 auto', padding: '0 1.5rem',
  height: 68, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
};
const logoStyle = {
  display: 'flex', alignItems: 'center', gap: 10,
  filter: 'drop-shadow(0 0 10px rgba(200,169,110,0.3))',
};
const logoTextStyle = {
  fontFamily: "'Cormorant Garamond', serif",
  fontSize: '1.35rem', fontWeight: 700,
  background: 'linear-gradient(135deg, #e8c98a, #c8a96e)',
  WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
  letterSpacing: '0.03em',
};
const linksStyle = {
  display: 'flex', gap: '2rem', listStyle: 'none',
  '@media(max-width:768px)': { display: 'none' },
};
const linkStyle = {
  fontSize: '0.875rem', fontWeight: 500,
  transition: 'color 0.2s', cursor: 'pointer',
  letterSpacing: '0.02em',
};
const actionsStyle = { display: 'flex', gap: '0.6rem', alignItems: 'center' };
const iconBtnStyle = {
  position: 'relative',
  background: 'rgba(255,255,255,0.04)',
  border: '1px solid rgba(255,255,255,0.07)',
  color: 'var(--text2)', width: 40, height: 40,
  borderRadius: 10, cursor: 'pointer',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  fontSize: '1rem', transition: 'all 0.2s',
};
const badgeStyle = {
  position: 'absolute', top: -5, right: -5,
  background: 'var(--accent)', color: '#1a1208',
  fontSize: 10, fontWeight: 800,
  width: 18, height: 18, borderRadius: '50%',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
};
const btnGoldSmStyle = {
  background: 'linear-gradient(135deg, #c8a96e, #a8843e)',
  color: '#1a1208', fontSize: '0.8rem', fontWeight: 700,
  padding: '0.45rem 1rem', borderRadius: 8, cursor: 'pointer',
  letterSpacing: '0.04em', border: 'none',
};
const hamburgerStyle = {
  display: 'none', background: 'none', border: 'none',
  color: 'var(--text)', fontSize: '1.3rem', cursor: 'pointer',
  '@media(max-width:768px)': { display: 'block' },
};
const mobileMenuStyle = {
  borderTop: '1px solid rgba(255,255,255,0.05)',
  padding: '1rem 1.5rem',
  display: 'flex', flexDirection: 'column', gap: '0.75rem',
};
const mobileLinkStyle = {
  color: 'var(--text2)', fontSize: '1rem',
  padding: '0.5rem 0', borderBottom: '1px solid rgba(255,255,255,0.04)',
};
