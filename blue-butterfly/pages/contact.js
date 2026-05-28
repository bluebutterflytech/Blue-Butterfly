import { useState } from 'react';
import Head from 'next/head';
import Layout from '../components/Layout';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  function handleSend(e) {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    const msg = `Hello Blue Butterfly! 🦋\n\nName: ${form.name}\nEmail: ${form.email}\nSubject: ${form.subject}\n\nMessage: ${form.message}`;
    window.open(`https://wa.me/919080873605?text=${encodeURIComponent(msg)}`, '_blank');
    setForm({ name: '', email: '', subject: '', message: '' });
  }

  return (
    <>
      <Head><title>Contact Us — Blue Butterfly</title></Head>
      <Layout>
        <div style={headerStyle}>
          <div style={fabricStyle} />
          <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
            <div className="tag">📬 Get in Touch</div>
            <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 'clamp(2rem,5vw,3rem)', fontWeight: 900 }}>
              Contact Us
            </h1>
            <p style={{ color: 'var(--text2)', marginTop: '0.5rem', maxWidth: 500, margin: '0.5rem auto 0' }}>
              We'd love to hear from you. Reach out and we'll respond promptly.
            </p>
          </div>
        </div>

        <div className="container" style={{ padding: '3.5rem 1.5rem' }}>
          <div style={gridStyle}>
            {/* Info */}
            <div>
              <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: '1.75rem', marginBottom: '2rem' }}>
                Let's Talk
              </h2>
              <div style={infoListStyle}>
                {[
                  { icon: '📞', title: 'Phone / WhatsApp', val: '+91 9080873605', href: 'https://wa.me/919080873605' },
                  { icon: '📧', title: 'Email', val: 'bluebutterflytechofficial@gmail.com', href: 'mailto:bluebutterflytechofficial@gmail.com' },
                  { icon: '📍', title: 'Location', val: 'Chennai, Tamil Nadu, India', href: null },
                  { icon: '🕐', title: 'Working Hours', val: 'Mon–Sat: 9AM – 8PM IST', href: null },
                ].map(item => (
                  <div key={item.title} style={infoItemStyle}>
                    <div style={infoIconStyle}>{item.icon}</div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: 3 }}>{item.title}</div>
                      {item.href
                        ? <a href={item.href} target="_blank" rel="noreferrer" style={{ color: 'var(--text3)', fontSize: '0.85rem' }}>{item.val}</a>
                        : <span style={{ color: 'var(--text3)', fontSize: '0.85rem' }}>{item.val}</span>
                      }
                    </div>
                  </div>
                ))}
              </div>

              <a href="https://wa.me/919080873605" target="_blank" rel="noreferrer">
                <button className="btn btn-whatsapp btn-lg" style={{ width: '100%', justifyContent: 'center', marginTop: '2rem' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
                  Start Chat on WhatsApp
                </button>
              </a>

              {/* Social */}
              <div style={{ marginTop: '2rem' }}>
                <div style={{ color: 'var(--text3)', fontSize: '0.78rem', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
                  Follow Us
                </div>
                <div style={{ display: 'flex', gap: 10 }}>
                  {['📘 Facebook','📸 Instagram','🐦 Twitter','▶️ YouTube'].map(s => (
                    <div key={s} style={socialStyle}>{s.split(' ')[0]}</div>
                  ))}
                </div>
              </div>
            </div>

            {/* Form */}
            <div style={formCardStyle}>
              <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: '1.4rem', marginBottom: '1.5rem' }}>
                Send a Message
              </h3>
              <form onSubmit={handleSend}>
                <div style={fgStyle}>
                  <label>Your Name *</label>
                  <input type="text" placeholder="Arjun Kumar" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
                </div>
                <div style={fgStyle}>
                  <label>Email *</label>
                  <input type="email" placeholder="you@email.com" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
                </div>
                <div style={fgStyle}>
                  <label>Subject</label>
                  <input type="text" placeholder="Order inquiry, feedback..." value={form.subject} onChange={e => setForm({...form, subject: e.target.value})} />
                </div>
                <div style={fgStyle}>
                  <label>Message *</label>
                  <textarea placeholder="Write your message..." value={form.message} onChange={e => setForm({...form, message: e.target.value})} required style={{ minHeight: 130 }} />
                </div>
                <button type="submit" className="btn btn-gold btn-full btn-lg" style={{ marginTop: '0.5rem' }}>
                  Send via WhatsApp 📨
                </button>
              </form>
            </div>
          </div>
        </div>
      </Layout>
    </>
  );
}

const headerStyle = { background: 'var(--bg-card)', borderBottom: '1px solid var(--border)', padding: '3rem 0 2.5rem', position: 'relative', overflow: 'hidden' };
const fabricStyle = { position: 'absolute', inset: 0, backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 5px, rgba(200,169,110,0.03) 5px, rgba(200,169,110,0.03) 6px)` };
const gridStyle = { display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '4rem', alignItems: 'start' };
const infoListStyle = { display: 'flex', flexDirection: 'column', gap: '1.25rem' };
const infoItemStyle = { display: 'flex', gap: 14, alignItems: 'flex-start' };
const infoIconStyle = { width: 44, height: 44, background: 'rgba(200,169,110,0.08)', border: '1px solid rgba(200,169,110,0.2)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem', flexShrink: 0 };
const formCardStyle = { background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 16, padding: '2rem' };
const fgStyle = { marginBottom: '1rem' };
const socialStyle = { width: 38, height: 38, background: 'var(--bg-raised)', border: '1px solid var(--border)', borderRadius: 9, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.9rem', cursor: 'pointer' };
