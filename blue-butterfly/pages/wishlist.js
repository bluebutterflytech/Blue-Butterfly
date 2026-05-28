import Head from 'next/head';
import Link from 'next/link';
import Layout from '../components/Layout';
import ProductCard from '../components/ProductCard';
import { useApp } from './_app';

export default function Wishlist() {
  const { products, wishlist } = useApp();
  const saved = products.filter(p => wishlist.includes(p.id));

  return (
    <>
      <Head><title>Wishlist — Blue Butterfly</title></Head>
      <Layout>
        <div style={headerStyle}>
          <div style={fabricStyle} />
          <div className="container" style={{ position: 'relative', zIndex: 1 }}>
            <div className="tag">❤️ Saved</div>
            <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 'clamp(2rem,5vw,3rem)', fontWeight: 900 }}>
              My Wishlist
            </h1>
            <p style={{ color: 'var(--text2)', marginTop: '0.5rem' }}>{saved.length} saved items</p>
          </div>
        </div>

        <div className="container" style={{ padding: '2.5rem 1.5rem' }}>
          {saved.length > 0 ? (
            <div style={gridStyle}>
              {saved.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          ) : (
            <div style={emptyStyle}>
              <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>💔</div>
              <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: '1.75rem', marginBottom: '0.75rem' }}>
                Nothing saved yet
              </h2>
              <p style={{ color: 'var(--text3)', marginBottom: '2rem' }}>
                Browse our collection and tap the heart icon to save items here
              </p>
              <Link href="/shop">
                <button className="btn btn-gold btn-lg">Browse Collection →</button>
              </Link>
            </div>
          )}
        </div>
      </Layout>
    </>
  );
}

const headerStyle = {
  background: 'var(--bg-card)', borderBottom: '1px solid var(--border)',
  padding: '3rem 0 2.5rem', position: 'relative', overflow: 'hidden',
};
const fabricStyle = {
  position: 'absolute', inset: 0,
  backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 5px, rgba(200,169,110,0.03) 5px, rgba(200,169,110,0.03) 6px)`,
};
const gridStyle = {
  display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1.5rem',
};
const emptyStyle = { textAlign: 'center', padding: '6rem 2rem', color: 'var(--text3)' };
