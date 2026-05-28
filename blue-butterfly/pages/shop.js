import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Layout from '../components/Layout';
import ProductCard from '../components/ProductCard';
import { useApp } from './_app';

const CATS = ['All', 'T-Shirt', 'Hoodie', 'Shirt', 'Pants', 'Jacket', 'Accessories'];

export default function Shop() {
  const { products } = useApp();
  const router = useRouter();
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('default');

  useEffect(() => {
    if (router.query.cat) setFilter(router.query.cat);
  }, [router.query.cat]);

  let list = [...products];
  if (filter !== 'All') list = list.filter(p => p.cat === filter);
  if (search) list = list.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.cat.toLowerCase().includes(search.toLowerCase()) ||
    (p.desc || '').toLowerCase().includes(search.toLowerCase())
  );
  if (sort === 'price-low') list.sort((a, b) => a.price - b.price);
  else if (sort === 'price-high') list.sort((a, b) => b.price - a.price);
  else if (sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name));
  else if (sort === 'rating') list.sort((a, b) => (b.rating || 0) - (a.rating || 0));

  return (
    <>
      <Head><title>Shop — Blue Butterfly</title></Head>
      <Layout>
        {/* Page header */}
        <div style={pageHeaderStyle}>
          <div style={headerFabricStyle} />
          <div className="container" style={{ position: 'relative', zIndex: 1 }}>
            <div className="tag">🛍️ Collection</div>
            <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 'clamp(2rem,5vw,3.5rem)', fontWeight: 900 }}>
              All Products
            </h1>
            <p style={{ color: 'var(--text2)', marginTop: '0.5rem' }}>
              {list.length} items available
            </p>
          </div>
        </div>

        <div className="container" style={{ padding: '2.5rem 1.5rem' }}>
          {/* Filters row */}
          <div style={filtersStyle}>
            {/* Search */}
            <div style={searchWrapStyle}>
              <span style={searchIconStyle}>🔍</span>
              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                style={searchInputStyle}
              />
            </div>

            {/* Category pills */}
            <div style={pillsStyle}>
              {CATS.map(c => (
                <button
                  key={c}
                  onClick={() => setFilter(c)}
                  style={{
                    ...pillStyle,
                    ...(filter === c ? pillActiveStyle : {}),
                  }}
                >
                  {c}
                </button>
              ))}
            </div>

            {/* Sort */}
            <select value={sort} onChange={e => setSort(e.target.value)} style={sortStyle}>
              <option value="default">Sort: Default</option>
              <option value="price-low">Price: Low → High</option>
              <option value="price-high">Price: High → Low</option>
              <option value="rating">Top Rated</option>
              <option value="name">Name A–Z</option>
            </select>
          </div>

          {/* Grid */}
          {list.length > 0 ? (
            <div style={gridStyle}>
              {list.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          ) : (
            <div style={emptyStyle}>
              <div style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>🔍</div>
              <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: '1.5rem', marginBottom: '0.5rem' }}>No products found</h3>
              <p style={{ color: 'var(--text3)' }}>Try adjusting your search or filters</p>
              <button className="btn btn-ghost" style={{ marginTop: '1.5rem' }} onClick={() => { setFilter('All'); setSearch(''); }}>
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </Layout>
    </>
  );
}

const pageHeaderStyle = {
  background: 'var(--bg-card)',
  borderBottom: '1px solid var(--border)',
  padding: '3rem 0 2.5rem',
  position: 'relative', overflow: 'hidden',
};
const headerFabricStyle = {
  position: 'absolute', inset: 0,
  backgroundImage: `
    repeating-linear-gradient(45deg, transparent, transparent 5px, rgba(200,169,110,0.03) 5px, rgba(200,169,110,0.03) 6px),
    repeating-linear-gradient(-45deg, transparent, transparent 5px, rgba(45,212,191,0.02) 5px, rgba(45,212,191,0.02) 6px)
  `,
};
const filtersStyle = {
  display: 'flex', alignItems: 'center', gap: '1rem',
  flexWrap: 'wrap', marginBottom: '2rem',
};
const searchWrapStyle = { position: 'relative', minWidth: 220 };
const searchIconStyle = {
  position: 'absolute', left: '0.85rem', top: '50%',
  transform: 'translateY(-50%)', fontSize: '0.85rem', pointerEvents: 'none',
};
const searchInputStyle = {
  paddingLeft: '2.4rem', borderRadius: 50,
  background: 'var(--bg-raised)',
  border: '1px solid var(--border)',
  color: 'var(--text)', width: '100%',
};
const pillsStyle = { display: 'flex', gap: '0.5rem', flexWrap: 'wrap', flex: 1 };
const pillStyle = {
  background: 'var(--bg-raised)', border: '1px solid var(--border)',
  color: 'var(--text2)', padding: '0.4rem 1rem', borderRadius: 50,
  fontSize: '0.82rem', cursor: 'pointer', fontFamily: "'DM Sans',sans-serif",
  fontWeight: 500, transition: 'all 0.2s', letterSpacing: '0.02em',
};
const pillActiveStyle = {
  background: 'rgba(200,169,110,0.12)',
  borderColor: 'var(--border2)', color: 'var(--accent)',
};
const sortStyle = {
  background: 'var(--bg-raised)', border: '1px solid var(--border)',
  color: 'var(--text2)', borderRadius: 50, padding: '0.45rem 1rem',
  fontSize: '0.82rem', cursor: 'pointer', width: 'auto',
};
const gridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
  gap: '1.5rem',
};
const emptyStyle = {
  textAlign: 'center', padding: '5rem 2rem',
  color: 'var(--text3)',
};
