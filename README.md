# 🖤 THE NOIR — Online Clothing Store

A full-stack online clothing store built with **Vue 3**, **TypeScript** and an **Express + Supabase** backend.
Two roles (Buyer and Seller), a filterable catalog, cart, favorites, checkout, orders with replacement requests,
reviews, password reset by email code, and a bilingual interface (Russian / English).

> This is a demo store: checkout does not process real payments.

---

## 🚀 Technology stack

### Frontend

* **Framework:** [Vue 3](https://vuejs.org/) (Composition API, `<script setup>`)
* **Language:** [TypeScript](https://www.typescriptlang.org/)
* **Build tool:** [Vite](https://vitejs.dev/)
* **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
* **Routing:** [Vue Router](https://router.vuejs.org/)
* **Server state:** [TanStack Query](https://tanstack.com/query/latest) (queries, mutations, cache)
* **i18n:** [vue-i18n](https://vue-i18n.intlify.dev/) (Russian and English)
* **Validation:** [Zod](https://zod.dev/)
* **Architecture:** [Feature-Sliced Design](https://feature-sliced.design/), checked with [Steiger](https://github.com/feature-sliced/steiger)

### Backend

* **Server:** [Express 5](https://expressjs.com/) + TypeScript, bundled with esbuild
* **Database & storage:** [Supabase](https://supabase.com/) (Postgres, SQL functions, file storage)
* **Auth:** JWT in HttpOnly cookies (access + refresh with rotation), bcrypt, Google sign-in
* **Email:** [Brevo](https://www.brevo.com/) transactional API (reset codes, contact form)
* **Security:** helmet, CORS allow-list, CSRF origin check, rate limiting
* **Images:** sharp, converted to WebP
* **Hosting:** [Render](https://render.com/)

---

## ✨ Core functionality

### Catalog and products

* 📦 **Product catalog** with filtering by category, size, color, gender, availability and price, plus search.
* 🎨 **Colors and sizes** stored as JSON (HEX codes) with interactive selection and visual indicators.
* 🗓️ **Collections:** seasonal catalog, new collections and a "new this week" list on the home page.
* ⭐ **Reviews and ratings** with photos.
* 🖱️ **Horizontal scroll:** custom `v-horizontal-scroll` directive for scrolling lists with the mouse wheel.

### Buyer

* 🛒 **Cart** with quantity, color and size per item, and selection of items for an order.
* ❤️ **Favorites.**
* 💳 **Checkout** in steps (contact info, shipping, payment) with saved addresses and saved payment cards.
* 📋 **Orders:** history, order statuses, and replacement requests for an order or a single item.
* 👤 **Profile:** personal data, avatar, saved addresses and cards.

### Seller

* 🧥 **Product management:** create and edit products with image upload; confirmation modals before deleting.
* 📈 **Seller orders and sales statistics.** Orders stay visible even after a product is deleted.

### Accounts and security

* 🔐 **Sign up / sign in** with email and password, or with Google (Buyer accounts).
* 🔁 **Password reset by email code:** send a 6-digit code, verify it (OTP-style input with auto-advance), set a new password.
* 📨 **Contact form** that delivers messages to the store owner's inbox.
* 🛡️ Rate limiting, email normalization, input sanitizing and secure cookies.

### Interface

* 🌍 **Two languages** (Russian / English) with a switcher.
* 📱 **Responsive design** for phones, tablets and laptops.
* 📄 **Info pages:** About, Prices, Contacts (with a contactless contact form) and a custom 404 page.
* 🔔 **Notifications** and shared confirm-delete modals.

---

## 🛠️ Quick Start (Installation and Launch)

To run the project locally, follow these steps:

### 1. Cloning a repository

```bash
git clone https://github.com/romansif/Clothes-Store.git
cd Clothes-Store
```

### 2. Installing dependencies

```bash
pnpm install
```

### 3. Environment variables

Create a `.env` file for the backend (it is git-ignored, never commit it). Use a **separate random value** for every secret:

```env
# Server
PORT=3000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173

# Supabase (plus your Supabase key, see src/db/supabase.ts)
SUPABASE_URL=

# Auth
JWT_ACCESS_SECRET=          # random string, 32+ characters
JWT_REFRESH_SECRET=         # random string, 32+ characters
CARD_FINGERPRINT_KEY=
GOOGLE_CLIENT_ID=

# Email (Brevo)
BREVO_API_KEY=
MAIL_FROM_EMAIL=            # must be a verified sender in Brevo
MAIL_FROM_NAME=THE NOIR
RESET_CODE_SECRET=          # random string, 32+ characters
CONTACT_TO_EMAIL=           # where messages from the contact form are delivered
```

On Render, set the same variables in the service's *Environment* settings and set `NODE_ENV=production`.

### 4. Launch in development mode (both the backend and frontend are launched)

```bash
pnpm run dev
```

---

## 📦 Production Build

To build an optimized project for deployment:

```bash
pnpm run build
```

The backend is bundled by esbuild into `dist/server.js`.

---

## 🧱 Project structure

The frontend follows Feature-Sliced Design:

```
src/
├── app/        # app setup: router, layouts, global styles, providers
├── pages/      # route-level pages
├── widgets/    # large self-contained blocks (navigation, footer, lists)
├── features/   # user actions (orders, login-auth, product-form, ...)
├── entities/   # business entities (product, order item, review, ...)
└── shared/     # UI kit, API client, utilities, i18n
```

Check layer rules with Steiger:

```bash
pnpm exec steiger src
```

### 2. Verify the locally built build

```bash
pnpm run preview
```
