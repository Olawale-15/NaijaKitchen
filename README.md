# 🍽️ SavoryBite — Premium Restaurant Web Application

A fully-featured, client-ready restaurant frontend demo built with Next.js 14, TypeScript, Tailwind CSS, Framer Motion, and more. Designed to showcase to restaurant clients as a real product demo.

---

## ✨ Features

- 🏠 **Landing Page** — Hero, featured dishes, stats, chefs, testimonials, offers, CTA
- 🍴 **Full Menu** — Search, category filters, sort, 30 dishes with details modal
- 🛒 **Cart System** — Add/remove/update, promo codes, persisted state
- 💳 **Checkout** — Multi-step form with delivery/pickup, payment methods, order confirmation
- 📅 **Reservations** — Full booking form with validation and confirmation card
- 🧑‍🍳 **About Page** — Story, values, chef profiles, gallery, timeline
- 📞 **Contact** — Form, map placeholder, FAQ accordion, opening hours
- 🎁 **Specials** — Offers, promo codes, loyalty club teaser
- 📊 **Admin Dashboard Preview** — Orders, reservations, revenue chart, menu management

---

## 🛠 Tech Stack

| Tech | Usage |
|------|-------|
| **Next.js 14** | App Router, SSR/CSR |
| **TypeScript** | Full type safety |
| **Tailwind CSS** | Styling |
| **Framer Motion** | Animations |
| **Zustand** | Cart state management |
| **React Hook Form + Zod** | Form validation |
| **Lucide React** | Icons |
| **Sonner** | Toast notifications |
| **Next/Image** | Optimised images |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# 1. Clone or unzip the project
cd savorybite

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

---

## 📁 Project Structure

```
src/
├── app/                      # Next.js App Router pages
│   ├── page.tsx              # Home page
│   ├── menu/                 # Menu browsing
│   ├── reservations/         # Table booking
│   ├── cart/                 # Shopping cart
│   ├── checkout/             # Checkout flow
│   ├── about/                # About the restaurant
│   ├── contact/              # Contact page
│   ├── specials/             # Offers & promotions
│   └── dashboard-preview/    # Admin dashboard demo
│
├── components/
│   ├── layout/               # Navbar, Footer
│   ├── home/                 # Hero, Featured, Chefs, etc.
│   ├── menu/                 # FoodCard, DishDetailsModal
│   ├── cart/                 # CartDrawer
│   └── shared/               # SectionHeading, StarRating, SpicyBadge
│
├── data/                     # Local mock data
│   ├── menu.ts               # 30 menu items
│   ├── testimonials.ts       # 6 testimonials
│   ├── chefs.ts              # 3 chef profiles
│   ├── offers.ts             # 6 promotional offers
│   └── dashboard.ts          # Orders, reservations, stats
│
├── store/
│   └── cart-store.ts         # Zustand cart store (persisted)
│
├── types/
│   └── index.ts              # All TypeScript types
│
└── lib/
    ├── utils.ts              # Helper functions
    └── constants.ts          # App-wide constants
```

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| Primary Dark | `#1C1C1E` (Charcoal) |
| Gold Accent | `#C9A84C` |
| Gold Light | `#E2C97E` |
| Background | `#FAF7F2` (Cream) |
| Display Font | Cormorant Garamond |
| Body Font | Inter |

---

## 🧪 Test the Features

### Cart & Checkout
1. Go to **Menu**
2. Click any dish and add it to cart
3. Use promo code `DATENIGHT` or `SAVE15` at cart
4. Complete checkout with any dummy card details

### Reservations
1. Go to **Reservations**
2. Fill in the form with any details
3. Submit to see the confirmation card

### Admin Dashboard
1. Go to **/dashboard-preview**
2. Switch between Overview, Orders, Reservations, Menu tabs

---

## 📝 Notes

- This is a **frontend-only demo** — no backend, database, or real payments
- All images are sourced from Unsplash (free to use)
- Cart state is persisted via `localStorage` through Zustand persist middleware
- The app is fully responsive across mobile, tablet, and desktop

---

## 📦 Deployment

Deploy instantly to Vercel:

```bash
npx vercel
```

Or to Netlify, Railway, or any Node.js hosting.

---

## 📄 License

MIT — free to use as a client demo or starting point for a production application.

---

**Built with ❤️ by SavoryBite Demo Team**
