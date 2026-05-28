import { useEffect, useRef } from 'react';
import Link from 'next/link';
import Head from 'next/head';
import Layout from '../components/Layout';
import ProductCard from '../components/ProductCard';
import { useApp } from './_app';

const REVIEWS = [
  { name: 'Arjun R.', loc: 'Chennai', text: 'The oversized tee quality is unreal. Fabric is thick, print is sharp and it fits exactly as shown. Already ordered two more colours!', stars: 5, av: 'AR' },
  { name: 'Priya M.', loc: 'Bangalore', text: 'Blue Butterfly hoodie is my best purchase this year. Super warm, the embroidery detail is so premium. Got endless compliments.', stars: 5, av: 'PM' },
  { name: 'Karthik S.', loc: 'Mumbai', text: 'Fast delivery, excellent packaging, and the shirt fits perfectly. Genuine quality at a fair price. Will be a loyal customer.', stars: 5, av: 'KS' },
  { name: 'Divya L.', loc: 'Hyderabad', text: 'Ordered graphic tees for our whole friend group. Everyone loved them — vibrant colours, super soft fabric. Will buy again!', stars: 5, av: 'DL' },
  { name: 'Rahul T.', loc: 'Delhi', text: 'The bomber jacket exceeded every expectation. Premium outer shell, warm lining, and the butterfly detail is subtle but stunning.', stars: 5, av: 'RT' },
  { name: 'Sneha K.', loc: 'Pune', text: 'WhatsApp ordering was so smooth and my cargo pants arrived in 2 days. Best clothing brand I\'ve found online, period.', stars: 5, av: 'SK' },
];

const CATS = [
  { name: 'T-Shirts', emoji: '👕', key: 'T-Shirt' },
  { name: 'Hoodies', emoji: '🧥', key: 'Hoodie' },
  { name: 'Shirts', emoji: '👔', key: 'Shirt' },
  { name: 'Pants', emoji: '👖', key: 'Pants' },
  { name: 'Jackets', emoji: '🫱', key: 'Jacket' },
  { name: 'Accessories', emoji: '🎒', key: 'Accessories' },
];

export default function Home() {
  const { products } = useApp();
  const featured = products.filter(p => p.featured).slice(0, 4);
  const trending = products.filter(p => p.trending).slice(0, 4);
  const marqueeRef = useRef(null);

  return (
    <>
      <Head>
        <title>Blue Butterfly — Premium Fashion Brand</title>
      </Head>
      <Layout>
        {/* ─── HERO ─── */}
        <section style={heroStyle}>
          {/* Fabric grid overlay */}
          <div style={heroFabricStyle} />
          {/* Radial glow */}
          <div style={heroGlowStyle} />

          <div style={heroContentStyle}>
            <div style={tagStyle}>✦ New Collection 2025</div>
            <h1 style={heroH1Style}>
              Wear The<br />
              <span style={heroSpanStyle}>Wings of Style</span>
            </h1>
            <p style={heroDescStyle}>
              Premium T-shirts, hoodies & fashion wear crafted for those who dare to stand out.<br />
              Quality meets aesthetic in every single thread.
            </p>
            <div style={heroBtnsStyle}>
              <Link href="/shop">
                <button className="btn btn-gold btn-lg">Shop Collection →</button>
              </Link>
              <a href="https://wa.me/919080873605" target="_blank" rel="noreferrer">
                <button className="btn btn-whatsapp btn-lg">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
                  WhatsApp Order
                </button>
              </a>
            </div>
            {/* Stats */}
            <div style={statsRowStyle}>
              {[['500+','Products'],['10K+','Happy Customers'],['4.9 ★','Avg Rating'],['48hr','Delivery']].map(([n,l]) => (
                <div key={l} style={statStyle}>
                  <div style={statNumStyle}>{n}</div>
                  <div style={statLblStyle}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Floating clothing emojis */}
          <div style={floatingEmojisStyle}>
            {['👕','🧥','👔','👖','🦋','✨','👗','🎽'].map((e, i) => (
              <div key={i} style={{ ...floatEmojiStyle, ...floatPositions[i] }}>{e}</div>
            ))}
          </div>
        </section>

        {/* ─── MARQUEE ─── */}
        <div style={marqueeWrapStyle}>
          <div style={marqueeTrackStyle} ref={marqueeRef}>
            {[...Array(2)].flatMap(() =>
              ['FREE DELIVERY ON ₹999+','NEW ARRIVALS WEEKLY','PREMIUM QUALITY GUARANTEED','EASY RETURNS','BLUE BUTTERFLY — WEAR THE WINGS','LIMITED EDITION DROPS','AUTHENTIC FABRICS'].map((t, i) => (
                <span key={`${t}${i}`} style={marqueeItemStyle}>
                  <span style={{ color: 'var(--accent)', marginRight: 10 }}>🦋</span>
                  {t}
                </span>
              ))
            )}
          </div>
        </div>

        {/* ─── FEATURED ─── */}
        <section className="section" style={{ background: 'var(--bg-base)' }}>
          <div className="container">
            <div style={sectionHeadStyle}>
              <div className="tag">🔥 Hot Right Now</div>
              <h2 style={sectionH2Style}>Featured Picks</h2>
              <p style={sectionDescStyle}>Handpicked styles defining the season — bold prints to timeless classics</p>
            </div>
            <div style={gridStyle}>
              {featured.length > 0
                ? featured.map(p => <ProductCard key={p.id} product={p} />)
                : products.slice(0, 4).map(p => <ProductCard key={p.id} product={p} />)
              }
            </div>
            <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
              <Link href="/shop">
                <button className="btn btn-ghost btn-lg">View All Products →</button>
              </Link>
            </div>
          </div>
        </section>

        {/* ─── CATEGORIES ─── */}
        <section className="section-sm" style={{ background: 'var(--bg-deep)' }}>
          <div className="container">
            <div style={sectionHeadStyle}>
              <div className="tag">🛍️ Browse</div>
              <h2 style={sectionH2Style}>Shop by Category</h2>
            </div>
            <div style={catGridStyle}>
              {CATS.map(c => {
                const count = products.filter(p => p.cat === c.key).length;
                return (
                  <Link key={c.key} href={`/shop?cat=${c.key}`} style={catCardStyle}>
                    <div style={catEmojiStyle}>{c.emoji}</div>
                    <div style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: '1rem', marginBottom: 3 }}>{c.name}</div>
                    <div style={{ color: 'var(--text3)', fontSize: '0.75rem' }}>{count} items</div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* ─── TRENDING ─── */}
        <section className="section" style={{ background: 'var(--bg-base)' }}>
          <div className="container">
            <div style={sectionHeadStyle}>
              <div className="tag">📈 Trending Now</div>
              <h2 style={sectionH2Style}>Most Loved T-Shirts</h2>
              <p style={sectionDescStyle}>The styles everyone is talking about this season</p>
            </div>
            <div style={gridStyle}>
              {(trending.length > 0 ? trending : products.slice(0, 4)).map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>

        {/* ─── REVIEWS ─── */}
        <section className="section" style={{ background: 'var(--bg-deep)' }}>
          <div className="container">
            <div style={sectionHeadStyle}>
              <div className="tag">💬 Testimonials</div>
              <h2 style={sectionH2Style}>What Customers Say</h2>
            </div>
            <div style={reviewsGridStyle}>
              {REVIEWS.map(r => (
                <div key={r.name} className="glass-card" style={reviewCardStyle}>
                  <div style={{ color: '#f0c060', fontSize: '1rem', marginBottom: '0.75rem' }}>
                    {'⭐'.repeat(r.stars)}
                  </div>
                  <p style={reviewTextStyle}>"{r.text}"</p>
                  <div style={reviewerStyle}>
                    <div style={avatarStyle}>{r.av}</div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{r.name}</div>
                      <div style={{ color: 'var(--text3)', fontSize: '0.75rem' }}>{r.loc}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── CTA STRIP ─── */}
        <section style={ctaStyle}>
          <div className="container" style={{ textAlign: 'center' }}>
            <div className="tag">📞 Get in Touch</div>
            <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 'clamp(1.8rem,4vw,2.5rem)', marginBottom: '0.75rem' }}>
              Need Help? We're Here.
            </h2>
            <p style={{ color: 'var(--text2)', marginBottom: '2rem' }}>Reach us on WhatsApp or email — we respond within the hour</p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <a href="https://wa.me/919080873605" target="_blank" rel="noreferrer">
                <button className="btn btn-whatsapp btn-lg">💬 WhatsApp Us</button>
              </a>
              <a href="mailto:bluebutterflytechofficial@gmail.com">
                <button className="btn btn-ghost btn-lg">📧 Email Us</button>
              </a>
            </div>
          </div>
        </section>
      </Layout>

      <style jsx global>{`
        @keyframes marquee { from { transform: translateX(0) } to { transform: translateX(-50%) } }
        @keyframes float { 0%,100% { transform: translateY(0) rotate(0deg) } 50% { transform: translateY(-15px) rotate(5deg) } }
        .marquee-track { animation: marquee 28s linear infinite; }
        .float-emoji { animation: float var(--dur,6s) ease-in-out infinite; }
      `}</style>
    </>
  );
}

// ── Styles ──
const heroStyle = {
  minHeight: 'calc(100vh - 68px)',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  position: 'relative', overflow: 'hidden', padding: '4rem 1.5rem',
  background: 'var(--bg-deep)',
};
const heroFabricStyle = {
  position: 'absolute', inset: 0, zIndex: 0,
  backgroundImage: `
    repeating-linear-gradient(45deg, transparent, transparent 4px, rgba(200,169,110,0.025) 4px, rgba(200,169,110,0.025) 5px),
    repeating-linear-gradient(-45deg, transparent, transparent 4px, rgba(45,212,191,0.018) 4px, rgba(45,212,191,0.018) 5px),
    repeating-linear-gradient(0deg, transparent, transparent 12px, rgba(255,255,255,0.022) 12px, rgba(255,255,255,0.022) 13px),
    repeating-linear-gradient(90deg, transparent, transparent 12px, rgba(255,255,255,0.016) 12px, rgba(255,255,255,0.016) 13px)
  `,
};
const heroGlowStyle = {
  position: 'absolute', inset: 0, zIndex: 1,
  background: 'radial-gradient(ellipse 70% 60% at 50% 45%, rgba(200,169,110,0.09) 0%, rgba(45,212,191,0.05) 40%, transparent 70%)',
};
const heroContentStyle = {
  position: 'relative', zIndex: 2,
  maxWidth: 780, textAlign: 'center',
};
const tagStyle = {
  display: 'inline-block',
  fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase',
  color: 'var(--teal)',
  background: 'rgba(45,212,191,0.08)', border: '1px solid rgba(45,212,191,0.2)',
  padding: '0.35rem 1rem', borderRadius: 50, marginBottom: '1.5rem',
};
const heroH1Style = {
  fontFamily: "'Cormorant Garamond',serif",
  fontSize: 'clamp(3rem,8vw,5.5rem)', fontWeight: 900, lineHeight: 1.08,
  marginBottom: '1.25rem', color: 'var(--text)',
};
const heroSpanStyle = {
  background: 'linear-gradient(135deg, #e8c98a 30%, #2dd4bf)',
  WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
};
const heroDescStyle = {
  color: 'var(--text2)', fontSize: '1.05rem', lineHeight: 1.75,
  marginBottom: '2.5rem', maxWidth: 560, margin: '0 auto 2.5rem',
};
const heroBtnsStyle = { display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '3rem' };
const statsRowStyle = { display: 'flex', gap: '3rem', justifyContent: 'center', flexWrap: 'wrap' };
const statStyle = { textAlign: 'center' };
const statNumStyle = { fontFamily: "'Cormorant Garamond',serif", fontSize: '2rem', fontWeight: 700, color: 'var(--accent)' };
const statLblStyle = { color: 'var(--text3)', fontSize: '0.75rem', letterSpacing: '0.06em', marginTop: 2 };
const floatingEmojisStyle = { position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none' };
const floatEmojiStyle = { position: 'absolute', fontSize: '2rem', opacity: 0.15, animation: 'float 6s ease-in-out infinite' };
const floatPositions = [
  { top: '12%', left: '5%', '--dur': '7s' },
  { top: '20%', right: '8%', '--dur': '5s' },
  { top: '55%', left: '3%', '--dur': '8s' },
  { top: '65%', right: '5%', '--dur': '6.5s' },
  { top: '80%', left: '12%', '--dur': '9s' },
  { top: '35%', right: '2%', '--dur': '7.5s' },
  { top: '88%', right: '15%', '--dur': '6s' },
  { top: '8%', right: '20%', '--dur': '8.5s' },
];
const marqueeWrapStyle = {
  borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)',
  padding: '0.85rem 0', overflow: 'hidden',
  background: 'rgba(200,169,110,0.04)',
};
const marqueeTrackStyle = {
  display: 'flex', gap: '2rem', whiteSpace: 'nowrap',
  animation: 'marquee 28s linear infinite',
};
const marqueeItemStyle = {
  color: 'var(--text3)', fontSize: '0.75rem', fontWeight: 600,
  letterSpacing: '0.12em', textTransform: 'uppercase',
  display: 'inline-flex', alignItems: 'center', paddingRight: '2rem',
};
const sectionHeadStyle = { textAlign: 'center', marginBottom: '2.5rem' };
const sectionH2Style = {
  fontFamily: "'Cormorant Garamond',serif",
  fontSize: 'clamp(2rem,4vw,2.75rem)', fontWeight: 700, marginBottom: '0.75rem',
};
const sectionDescStyle = { color: 'var(--text2)', maxWidth: 520, margin: '0 auto', lineHeight: 1.7 };
const gridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
  gap: '1.5rem',
};
const catGridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
  gap: '1rem',
};
const catCardStyle = {
  background: 'var(--bg-card)',
  border: '1px solid var(--border)',
  borderRadius: 14, padding: '1.5rem',
  textAlign: 'center', cursor: 'pointer',
  transition: 'all 0.25s',
  display: 'block', textDecoration: 'none', color: 'var(--text)',
};
const catEmojiStyle = { fontSize: '2.5rem', marginBottom: '0.5rem' };
const reviewsGridStyle = {
  display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))', gap: '1.5rem',
};
const reviewCardStyle = { padding: '1.5rem' };
const reviewTextStyle = {
  color: 'var(--text2)', fontSize: '0.875rem', lineHeight: 1.75,
  fontStyle: 'italic', marginBottom: '1.1rem',
};
const reviewerStyle = { display: 'flex', alignItems: 'center', gap: 10 };
const avatarStyle = {
  width: 38, height: 38, borderRadius: '50%',
  background: 'linear-gradient(135deg, var(--accent), var(--teal))',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  fontWeight: 700, fontSize: '0.85rem', color: '#0a1a14',
};
const ctaStyle = {
  padding: '5rem 1.5rem',
  background: 'linear-gradient(135deg, rgba(200,169,110,0.07), rgba(45,212,191,0.05))',
  borderTop: '1px solid var(--border)',
};
