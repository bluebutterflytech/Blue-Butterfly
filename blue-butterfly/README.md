# 🦋 Blue Butterfly — Premium Fashion E-Commerce

A complete Next.js e-commerce website for **Blue Butterfly** clothing brand, ready to deploy on Vercel.

---

## 🚀 Deploy to Vercel (Step-by-Step)

### Option A — GitHub + Vercel (Recommended)

1. **Create a GitHub repo** at github.com → New Repository → name it `blue-butterfly`
2. **Upload these files** (drag & drop all files into the repo)
3. **Go to [vercel.com](https://vercel.com)** → Sign up / Log in
4. Click **"Add New Project"** → Import your GitHub repo
5. Vercel auto-detects Next.js — click **"Deploy"**
6. ✅ Your site goes live in ~60 seconds!

### Option B — Vercel CLI

```bash
npm install -g vercel
cd blue-butterfly
npm install
vercel --prod
```

---

## 💻 Run Locally

```bash
npm install
npm run dev
# Open http://localhost:3000
```

---

## 🔐 Admin Panel

- **URL:** `/admin`
- **Username:** `admin`
- **Password:** `blue2025`

---

## 📱 Pages

| Page | URL |
|------|-----|
| Home | `/` |
| Shop | `/shop` |
| Product Detail | `/product/[id]` |
| Wishlist | `/wishlist` |
| Contact | `/contact` |
| Admin Panel | `/admin` |

---

## 🛍️ Features

- ✅ Dark theme with clothing fabric texture background
- ✅ Warm Gold + Electric Teal color palette
- ✅ Hero section with animated floating emojis
- ✅ Featured & Trending product sections
- ✅ Customer reviews section
- ✅ Shop with search, filter by category, sort
- ✅ Product detail with size/color picker
- ✅ WhatsApp order integration (+91 9080873605)
- ✅ Shopping cart sidebar
- ✅ Wishlist
- ✅ Admin panel — Add / Edit / Delete products
- ✅ Contact page with WhatsApp form
- ✅ Responsive for mobile & desktop
- ✅ Products saved in localStorage (browser)

---

## 🎨 Color Palette

| Token | Value | Use |
|-------|-------|-----|
| `--accent` | `#c8a96e` | Warm Gold — primary accent |
| `--accent2` | `#e8c98a` | Light Gold — headings |
| `--teal` | `#2dd4bf` | Electric Teal — badges, highlights |
| `--bg-deep` | `#0c0c0e` | Page background |
| `--bg-card` | `#18181d` | Cards, panels |

---

## 📞 Business Info

- **Phone/WhatsApp:** +91 9080873605
- **Email:** bluebutterflytechofficial@gmail.com
- **Location:** Chennai, Tamil Nadu, India

---

## 🔧 Tech Stack

- **Framework:** Next.js 14
- **Styling:** CSS-in-JS (inline styles + global CSS)
- **Storage:** localStorage (browser) — upgrade to MongoDB for multi-user
- **Fonts:** Cormorant Garamond + DM Sans
- **Deployment:** Vercel
