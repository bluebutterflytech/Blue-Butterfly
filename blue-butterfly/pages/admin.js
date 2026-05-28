import { useState, useEffect } from 'react';
import Head from 'next/head';
import { useApp } from './_app';
import { calcFinalPrice } from '../lib/store';

const ADMIN_USER = 'admin';
const ADMIN_PASS = 'blue2025';
const SIZES_ALL = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'];
const CATS = ['T-Shirt', 'Hoodie', 'Shirt', 'Pants', 'Jacket', 'Accessories'];
const EMOJIS = ['👕', '🧥', '👔', '👖', '🫱', '🎒', '🦋', '✨', '🎽', '🧣', '☁️', '🖤', '🤐'];

const emptyForm = {
  name: '', cat: 'T-Shirt', price: '', discount: '', stock: '',
  colors: '', sizes: ['M', 'L', 'XL'], desc: '', emoji: '👕',
  featured: false, trending: false,
};

export default function Admin() {
  const { products, setProducts } = useApp();
  const [loggedIn, setLoggedIn] = useState(false);
  const [tab, setTab] = useState('dashboard');
  const [user, setUser] = useState('');
  const [pass, setPass] = useState('');
  const [loginErr, setLoginErr] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  function login(e) {
    e.preventDefault();
    if (user === ADMIN_USER && pass === ADMIN_PASS) { setLoggedIn(true); setLoginErr(false); }
    else setLoginErr(true);
  }

  function openAdd() {
    setEditId(null);
    setForm(emptyForm);
    setModalOpen(true);
  }

  function openEdit(p) {
    setEditId(p.id);
    setForm({
      name: p.name, cat: p.cat, price: p.price, discount: p.discount || '',
      stock: p.stock, colors: (p.colors || []).join(', '),
      sizes: p.sizes || ['M', 'L', 'XL'], desc: p.desc || '',
      emoji: p.emoji || '👕', featured: !!p.featured, trending: !!p.trending,
    });
    setModalOpen(true);
  }

  function saveProduct(e) {
    e.preventDefault();
    const prod = {
      id: editId || 'p' + Date.now(),
      name: form.name,
      cat: form.cat,
      price: parseInt(form.price),
      discount: parseInt(form.discount) || 0,
      stock: parseInt(form.stock),
      colors: form.colors.split(',').map(s => s.trim()).filter(Boolean),
      sizes: form.sizes,
      desc: form.desc,
      emoji: form.emoji,
      featured: form.featured,
      trending: form.trending,
      rating: 4.5,
      reviews: 0,
    };
    if (editId) {
      setProducts(prev => prev.map(p => p.id === editId ? { ...p, ...prod } : p));
    } else {
      setProducts(prev => [...prev, prod]);
    }
    setModalOpen(false);
  }

  function deleteProduct(id) {
    setProducts(prev => prev.filter(p => p.id !== id));
    setDeleteConfirm(null);
  }

  function toggleSize(s) {
    setForm(f => ({
      ...f,
      sizes: f.sizes.includes(s) ? f.sizes.filter(x => x !== s) : [...f.sizes, s],
    }));
  }

  if (!loggedIn) {
    return (
      <>
        <Head><title>Admin Login — Blue Butterfly</title></Head>
        <div style={loginPageStyle}>
          <div style={loginCardStyle}>
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
              <svg width="48" height="48" viewBox="0 0 40 40" fill="none" style={{ marginBottom: 8 }}>
                <path d="M20 20 C10 8, 0 13, 3 20 C0 27, 10 32, 20 20Z" fill="#c8a96e" opacity="0.9"/>
                <path d="M20 20 C30 8, 40 13, 37 20 C40 27, 30 32, 20 20Z" fill="#e8c98a" opacity="0.85"/>
                <path d="M20 20 C13 29, 7 39, 13 39 C16 39, 19 37, 20 20Z" fill="#2dd4bf" opacity="0.85"/>
                <path d="M20 20 C27 29, 33 39, 27 39 C24 39, 21 37, 20 20Z" fill="#2dd4bf" opacity="0.7"/>
                <circle cx="20" cy="18" r="2.5" fill="#f2ede8"/>
              </svg>
              <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: '1.75rem', fontWeight: 700, marginBottom: 4 }}>Admin Login</h2>
              <p style={{ color: 'var(--text3)', fontSize: '0.85rem' }}>Blue Butterfly Management Panel</p>
            </div>
            {loginErr && (
              <div style={loginErrStyle}>Invalid credentials. Please try again.</div>
            )}
            <form onSubmit={login}>
              <div style={{ marginBottom: '1rem' }}>
                <label>Username</label>
                <input type="text" value={user} onChange={e => setUser(e.target.value)} placeholder="admin" required />
              </div>
              <div style={{ marginBottom: '1.5rem' }}>
                <label>Password</label>
                <input type="password" value={pass} onChange={e => setPass(e.target.value)} placeholder="••••••••" required />
              </div>
              <button type="submit" className="btn btn-gold btn-full btn-lg">
                Login to Dashboard
              </button>
              <p style={{ textAlign: 'center', color: 'var(--text3)', fontSize: '0.75rem', marginTop: '1rem' }}>
                Default: admin / blue2025
              </p>
            </form>
          </div>
        </div>
      </>
    );
  }

  const cats = new Set(products.map(p => p.cat)).size;
  const totalStock = products.reduce((s, p) => s + p.stock, 0);

  return (
    <>
      <Head><title>Admin Dashboard — Blue Butterfly</title></Head>

      <div style={adminLayoutStyle}>
        {/* Sidebar */}
        <aside style={sidebarStyle}>
          <div style={{ padding: '1.5rem 1.25rem', borderBottom: '1px solid var(--border)' }}>
            <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: '1.1rem', fontWeight: 700, color: 'var(--accent)' }}>
              Blue Butterfly
            </div>
            <div style={{ color: 'var(--text3)', fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: 2 }}>
              Admin Panel
            </div>
          </div>
          <nav style={{ padding: '1rem 0' }}>
            {[
              { id: 'dashboard', icon: '📊', label: 'Dashboard' },
              { id: 'products', icon: '👕', label: 'Products' },
              { id: 'orders', icon: '📦', label: 'Orders' },
              { id: 'settings', icon: '⚙️', label: 'Settings' },
            ].map(item => (
              <button
                key={item.id}
                onClick={() => setTab(item.id)}
                style={{
                  ...navItemStyle,
                  ...(tab === item.id ? navItemActiveStyle : {}),
                }}
              >
                <span>{item.icon}</span>
                {item.label}
              </button>
            ))}
          </nav>
          <div style={{ position: 'absolute', bottom: '1.5rem', left: 0, right: 0, padding: '0 1.25rem' }}>
            <button className="btn btn-outline btn-full" style={{ fontSize: '0.8rem' }} onClick={() => setLoggedIn(false)}>
              🚪 Logout
            </button>
          </div>
        </aside>

        {/* Main */}
        <main style={mainStyle}>
          {/* Dashboard */}
          {tab === 'dashboard' && (
            <div>
              <div style={pageHeadStyle}>
                <div>
                  <h2 style={h2Style}>Dashboard</h2>
                  <p style={{ color: 'var(--text3)', fontSize: '0.85rem' }}>Welcome back, Admin 👋</p>
                </div>
                <button className="btn btn-gold" onClick={openAdd}>+ Add Product</button>
              </div>
              <div style={statsGridStyle}>
                {[
                  { label: 'Total Products', value: products.length, sub: 'In inventory' },
                  { label: 'Categories', value: cats, sub: 'Product types' },
                  { label: 'Total Stock', value: totalStock, sub: 'Units available' },
                  { label: 'Featured', value: products.filter(p => p.featured).length, sub: 'On homepage' },
                ].map(s => (
                  <div key={s.label} style={statCardStyle}>
                    <div style={{ color: 'var(--text3)', fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 6 }}>{s.label}</div>
                    <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: '2.5rem', fontWeight: 700, color: 'var(--accent)', lineHeight: 1 }}>{s.value}</div>
                    <div style={{ color: 'var(--text3)', fontSize: '0.78rem', marginTop: 4 }}>{s.sub}</div>
                  </div>
                ))}
              </div>
              <div style={quickActionsStyle}>
                <h4 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: '1.1rem', marginBottom: '1rem' }}>Quick Actions</h4>
                <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                  <button className="btn btn-gold" onClick={openAdd}>+ Add New Product</button>
                  <button className="btn btn-ghost" onClick={() => setTab('products')}>View All Products</button>
                  <a href="/" target="_blank" rel="noreferrer"><button className="btn btn-outline">↗ Visit Store</button></a>
                </div>
              </div>
            </div>
          )}

          {/* Products */}
          {tab === 'products' && (
            <div>
              <div style={pageHeadStyle}>
                <h2 style={h2Style}>Products <span style={{ color: 'var(--text3)', fontSize: '1rem', fontFamily: "'DM Sans'" }}>({products.length})</span></h2>
                <button className="btn btn-gold" onClick={openAdd}>+ Add Product</button>
              </div>
              <div style={tableWrapStyle}>
                <table style={tableStyle}>
                  <thead>
                    <tr>
                      {['Product', 'Category', 'Price', 'Stock', 'Tags', 'Actions'].map(h => (
                        <th key={h} style={thStyle}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {products.map(p => (
                      <tr key={p.id} style={trStyle}>
                        <td style={tdStyle}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                            <div style={prodThumbStyle}>{p.emoji}</div>
                            <div>
                              <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{p.name}</div>
                              <div style={{ color: 'var(--text3)', fontSize: '0.75rem' }}>{(p.sizes || []).join(', ')}</div>
                            </div>
                          </div>
                        </td>
                        <td style={tdStyle}>
                          <span style={catBadgeStyle}>{p.cat}</span>
                        </td>
                        <td style={tdStyle}>
                          <strong style={{ color: 'var(--accent)' }}>₹{calcFinalPrice(p.price, p.discount).toLocaleString()}</strong>
                          {p.discount > 0 && <span style={{ color: 'var(--teal)', fontSize: '0.75rem', marginLeft: 5 }}>-{p.discount}%</span>}
                        </td>
                        <td style={tdStyle}>
                          <span style={{ color: p.stock > 10 ? 'var(--teal)' : 'var(--red)', fontSize: '0.82rem', fontWeight: 600 }}>
                            {p.stock > 0 ? `✓ ${p.stock}` : '✗ Out'}
                          </span>
                        </td>
                        <td style={tdStyle}>
                          <div style={{ display: 'flex', gap: 4 }}>
                            {p.featured && <span style={tagBadgeStyle}>Featured</span>}
                            {p.trending && <span style={{ ...tagBadgeStyle, background: 'rgba(45,212,191,0.1)', borderColor: 'rgba(45,212,191,0.25)', color: 'var(--teal)' }}>Trending</span>}
                          </div>
                        </td>
                        <td style={tdStyle}>
                          <div style={{ display: 'flex', gap: 6 }}>
                            <button style={actionBtnStyle} onClick={() => openEdit(p)}>Edit</button>
                            <button style={{ ...actionBtnStyle, ...deleteBtnStyle }} onClick={() => setDeleteConfirm(p.id)}>Delete</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Orders */}
          {tab === 'orders' && (
            <div>
              <h2 style={h2Style}>Orders</h2>
              <div style={emptyTabStyle}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📦</div>
                <p style={{ color: 'var(--text3)' }}>Orders placed via WhatsApp will appear here once you integrate an order management backend.</p>
              </div>
            </div>
          )}

          {/* Settings */}
          {tab === 'settings' && (
            <div style={{ maxWidth: 500 }}>
              <h2 style={h2Style}>Settings</h2>
              <div style={settingsCardStyle}>
                <h4 style={{ fontFamily: "'Cormorant Garamond',serif", marginBottom: '1.25rem' }}>Store Information</h4>
                {[
                  ['Store Name', 'Blue Butterfly'],
                  ['WhatsApp', '+91 9080873605'],
                  ['Email', 'bluebutterflytechofficial@gmail.com'],
                  ['Location', 'Chennai, Tamil Nadu'],
                ].map(([l, v]) => (
                  <div key={l} style={{ marginBottom: '1rem' }}>
                    <label>{l}</label>
                    <input type="text" defaultValue={v} readOnly style={{ opacity: 0.7 }} />
                  </div>
                ))}
                <div style={{ marginBottom: '1.5rem' }}>
                  <label>Change Password</label>
                  <input type="password" placeholder="New password..." />
                </div>
                <button className="btn btn-gold">Save Settings</button>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Product Modal */}
      {modalOpen && (
        <>
          <div style={overlayStyle} onClick={() => setModalOpen(false)} />
          <div style={modalStyle}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: '1.5rem' }}>
                {editId ? 'Edit Product' : 'Add New Product'}
              </h3>
              <button style={closeBtnStyle} onClick={() => setModalOpen(false)}>✕</button>
            </div>
            <form onSubmit={saveProduct}>
              <div style={formGridStyle}>
                <div>
                  <label>Product Name *</label>
                  <input value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="e.g. Black Oversized Tee" required />
                </div>
                <div>
                  <label>Category *</label>
                  <select value={form.cat} onChange={e => setForm({...form, cat: e.target.value})} required>
                    {CATS.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label>Price (₹) *</label>
                  <input type="number" value={form.price} onChange={e => setForm({...form, price: e.target.value})} placeholder="999" required min="1" />
                </div>
                <div>
                  <label>Discount %</label>
                  <input type="number" value={form.discount} onChange={e => setForm({...form, discount: e.target.value})} placeholder="0" min="0" max="90" />
                </div>
                <div>
                  <label>Stock Qty *</label>
                  <input type="number" value={form.stock} onChange={e => setForm({...form, stock: e.target.value})} placeholder="50" required min="0" />
                </div>
                <div>
                  <label>Colors (comma separated)</label>
                  <input value={form.colors} onChange={e => setForm({...form, colors: e.target.value})} placeholder="Black, White, Blue" />
                </div>
                <div style={{ gridColumn: '1/-1' }}>
                  <label>Sizes</label>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 6 }}>
                    {SIZES_ALL.map(s => (
                      <div
                        key={s}
                        onClick={() => toggleSize(s)}
                        style={{
                          width: 44, height: 44, border: '1px solid',
                          borderColor: form.sizes.includes(s) ? 'var(--accent)' : 'var(--border)',
                          borderRadius: 9, display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontSize: '0.8rem', fontWeight: 700, cursor: 'pointer',
                          color: form.sizes.includes(s) ? 'var(--accent)' : 'var(--text3)',
                          background: form.sizes.includes(s) ? 'rgba(200,169,110,0.08)' : 'transparent',
                          transition: 'all 0.15s',
                        }}
                      >
                        {s}
                      </div>
                    ))}
                  </div>
                </div>
                <div style={{ gridColumn: '1/-1' }}>
                  <label>Emoji Icon</label>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 6 }}>
                    {EMOJIS.map(e => (
                      <div
                        key={e}
                        onClick={() => setForm({...form, emoji: e})}
                        style={{
                          width: 40, height: 40, borderRadius: 8, fontSize: '1.3rem',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          cursor: 'pointer',
                          border: `1px solid ${form.emoji === e ? 'var(--accent)' : 'var(--border)'}`,
                          background: form.emoji === e ? 'rgba(200,169,110,0.08)' : 'transparent',
                        }}
                      >
                        {e}
                      </div>
                    ))}
                  </div>
                </div>
                <div style={{ gridColumn: '1/-1' }}>
                  <label>Description</label>
                  <textarea value={form.desc} onChange={e => setForm({...form, desc: e.target.value})} placeholder="Describe the product..." />
                </div>
                <div>
                  <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                    <input type="checkbox" checked={form.featured} onChange={e => setForm({...form, featured: e.target.checked})} style={{ width: 'auto', accentColor: 'var(--accent)' }} />
                    Show on Homepage (Featured)
                  </label>
                </div>
                <div>
                  <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                    <input type="checkbox" checked={form.trending} onChange={e => setForm({...form, trending: e.target.checked})} style={{ width: 'auto', accentColor: 'var(--teal)' }} />
                    Mark as Trending
                  </label>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border)' }}>
                <button type="button" className="btn btn-outline" onClick={() => setModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-gold">{editId ? 'Update Product' : 'Add Product'}</button>
              </div>
            </form>
          </div>
        </>
      )}

      {/* Delete confirm */}
      {deleteConfirm && (
        <>
          <div style={overlayStyle} onClick={() => setDeleteConfirm(null)} />
          <div style={confirmStyle}>
            <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🗑️</div>
            <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: '1.3rem', marginBottom: '0.5rem' }}>Delete Product?</h3>
            <p style={{ color: 'var(--text3)', fontSize: '0.875rem', marginBottom: '1.5rem' }}>This action cannot be undone.</p>
            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center' }}>
              <button className="btn btn-outline" onClick={() => setDeleteConfirm(null)}>Cancel</button>
              <button className="btn" style={{ background: 'var(--red)', color: '#fff' }} onClick={() => deleteProduct(deleteConfirm)}>Delete</button>
            </div>
          </div>
        </>
      )}
    </>
  );
}

// Styles
const loginPageStyle = { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-deep)', padding: '2rem' };
const loginCardStyle = { background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 20, padding: '2.5rem', width: '100%', maxWidth: 400 };
const loginErrStyle = { background: 'rgba(248,113,113,0.1)', border: '1px solid rgba(248,113,113,0.3)', color: 'var(--red)', padding: '0.65rem 1rem', borderRadius: 8, fontSize: '0.85rem', marginBottom: '1rem' };
const adminLayoutStyle = { display: 'grid', gridTemplateColumns: '240px 1fr', minHeight: '100vh' };
const sidebarStyle = { background: 'var(--bg-card)', borderRight: '1px solid var(--border)', position: 'relative', overflow: 'hidden' };
const navItemStyle = { display: 'flex', alignItems: 'center', gap: 10, width: '100%', padding: '0.7rem 1.25rem', background: 'none', border: 'none', color: 'var(--text2)', fontSize: '0.875rem', fontFamily: "'DM Sans',sans-serif", fontWeight: 500, cursor: 'pointer', transition: 'all 0.2s', borderLeft: '2px solid transparent', textAlign: 'left' };
const navItemActiveStyle = { background: 'rgba(200,169,110,0.08)', color: 'var(--accent)', borderLeftColor: 'var(--accent)' };
const mainStyle = { background: 'var(--bg-deep)', padding: '2.5rem', overflow: 'auto', maxHeight: '100vh' };
const pageHeadStyle = { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' };
const h2Style = { fontFamily: "'Cormorant Garamond',serif", fontSize: '2rem', fontWeight: 700 };
const statsGridStyle = { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '1rem', marginBottom: '2rem' };
const statCardStyle = { background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 14, padding: '1.25rem' };
const quickActionsStyle = { background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 14, padding: '1.5rem' };
const tableWrapStyle = { background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 14, overflow: 'hidden' };
const tableStyle = { width: '100%', borderCollapse: 'collapse' };
const thStyle = { padding: '0.85rem 1rem', textAlign: 'left', fontSize: '0.72rem', fontWeight: 700, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.1em', borderBottom: '1px solid var(--border)', background: 'var(--bg-raised)' };
const trStyle = { transition: 'background 0.15s' };
const tdStyle = { padding: '1rem', borderBottom: '1px solid rgba(255,255,255,0.04)', fontSize: '0.875rem', verticalAlign: 'middle' };
const prodThumbStyle = { width: 46, height: 46, borderRadius: 10, background: 'var(--bg-raised)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' };
const catBadgeStyle = { background: 'rgba(200,169,110,0.1)', border: '1px solid rgba(200,169,110,0.2)', color: 'var(--accent)', fontSize: '0.72rem', fontWeight: 700, padding: '3px 10px', borderRadius: 50 };
const tagBadgeStyle = { background: 'rgba(200,169,110,0.08)', border: '1px solid rgba(200,169,110,0.2)', color: 'var(--accent)', fontSize: '0.7rem', padding: '2px 8px', borderRadius: 50 };
const actionBtnStyle = { background: 'transparent', border: '1px solid var(--border)', color: 'var(--text2)', padding: '4px 12px', borderRadius: 6, cursor: 'pointer', fontSize: '0.78rem', fontFamily: "'DM Sans',sans-serif", transition: 'all 0.2s' };
const deleteBtnStyle = { color: 'var(--red)', borderColor: 'rgba(248,113,113,0.2)' };
const emptyTabStyle = { background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 14, padding: '4rem', textAlign: 'center' };
const settingsCardStyle = { background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 14, padding: '1.5rem', marginTop: '1.5rem' };
const overlayStyle = { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(6px)', zIndex: 1000 };
const modalStyle = { position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 20, padding: '2rem', width: '100%', maxWidth: 680, maxHeight: '90vh', overflowY: 'auto', zIndex: 1001 };
const closeBtnStyle = { background: 'var(--bg-raised)', border: '1px solid var(--border)', color: 'var(--text2)', width: 34, height: 34, borderRadius: 8, cursor: 'pointer', fontSize: '0.9rem' };
const formGridStyle = { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' };
const confirmStyle = { position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 20, padding: '2.5rem', textAlign: 'center', zIndex: 1001, minWidth: 320 };
