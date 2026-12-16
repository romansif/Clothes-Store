# 🖤 THE NOIR — Online Clothing Store

A full-stack online clothing store built with Vue 3, TypeScript and an Express + Supabase backend. Two roles (Buyer and Seller), a filterable catalog, cart, favorites, checkout, orders with step-by-step statuses and replacement requests, reviews, private buyer–seller chat, password reset by email code, a bilingual interface (Russian / English) and a responsive layout that works on every screen from 320 px phones to wide desktops.

This is a demo store: checkout does not process real payments.

## 🚀 Technology stack

### Frontend
- **Framework:** Vue 3 (Composition API, `<script setup>`)
- **Language:** TypeScript
- **Build tool:** Vite
- **Styling:** Tailwind CSS v4
- **Routing:** Vue Router
- **Server state:** TanStack Query (queries, mutations, cache invalidation)
- **i18n:** vue-i18n (Russian and English), including translated form validation messages
- **Validation:** Zod (error messages are i18n keys, translated when shown)
- **Architecture:** Feature-Sliced Design, checked with Steiger

### Backend
- **Server:** Express 5 + TypeScript, bundled with esbuild
- **Database & storage:** Supabase (Postgres, SQL functions, file storage)
- **Auth:** JWT in HttpOnly cookies (access + refresh with rotation), bcrypt, Google sign-in
- **Email:** Brevo transactional API (reset codes, contact form, new-message notifications)
- **Uploads:** multer, images converted to WebP with sharp
- **Security:** helmet, CORS allow-list, CSRF origin check, rate limiting
- **Hosting:** Render

## ✨ Core functionality

### Catalog and products
- 📦 Product catalog with filtering by category, size, color, gender, availability and price, plus search.
- 🎨 Colors and sizes stored as JSON (HEX codes) with interactive selection and visual indicators.
- 🗓️ Collections: seasonal catalog, new collections and a "new this week" list on the home page.
- ⭐ Reviews and ratings with photos.
- 🖱️ Horizontal scroll: custom `v-horizontal-scroll` directive for scrolling lists with the mouse wheel.

### Buyer
- 🛒 Cart with quantity, color and size per item, and selection of items for an order.
- ❤️ Favorites.
- 💳 Checkout in steps (contact info, shipping, payment) with saved addresses and saved payment cards.
- 📋 Orders: history, live order statuses, and replacement requests for an order or a single item.
- 💬 "Message the seller" button on the product page that opens a chat about that product.
- 👤 Profile: personal data, avatar, saved addresses and cards.

### Seller
- 🧥 Product management: create and edit products with image upload; confirmation modals before deleting.
- 🚚 Order processing: move orders and individual items through the status flow.
- 📈 Seller orders and sales statistics. Orders stay visible even after a product is deleted.
- 💬 Inbox with all buyer conversations and unread counters.

### Order statuses
Orders and order items move through a fixed flow:

`Convene` → `Congregate` → `Sent` → `En Route` → `Delivered`

- Each status change stores its own date and time (for example `congregate_*`, `sent_*`, `delivered_*`).
- The status of the whole order is recomputed in the database from the statuses of its items (`recompute_order`).
- Sales statistics count items in `Convene`, `Congregate`, `Sent` and `En Route` as "in orders".

### Messages (buyer ↔ seller chat)
- 💬 One conversation per buyer, seller and product. Pressing "Message the seller" again opens the existing conversation.
- 📎 Messages can contain text, up to 5 photos and an attached product card.
- 🖼️ Photo viewer with arrows and numbered thumbnails.
- 👁️ Read receipts and per-conversation unread counters; the last message preview shows who wrote it.
- ⬇️ The message list scrolls to the newest message and shows a "jump to latest" button when you scroll up.
- ♻️ Older messages are paged on the server (`hasMore`).
- 📱 Responsive chat: on phones and tablets the conversation list and the chat are separate screens with a back button; from the `lg` breakpoint they sit side by side. The message box grows with the text, and photos and bubbles resize for narrow screens.
- ✉️ Email notification when a new message arrives (sent for the first unread message, so the recipient is not spammed).
- 🔒 Only the two participants can read or write in a conversation; a foreign conversation looks like a missing one (404).

### Accounts and security
- 🔐 Sign up / sign in with email and password, or with Google (Buyer accounts).
- 🔁 Password reset by email code: send a 6-digit code, verify it (OTP-style input with auto-advance), set a new password.
- 📨 Contact form that delivers messages to the store owner's inbox.
- 🛡️ Rate limiting (including per-user limits on chat messages), email normalization, input sanitizing, HTML escaping in emails and secure cookies.

### Interface
- 🌍 Two languages (Russian / English) with a switcher.
- 📱 Responsive design for every screen size, checked at 320, 360, 640, 768, 1024, 1280 and 1440 px:
  - A slide-out side menu on phones and tablets (navigation links, favorites, cart, language switcher). Items that fit in the header on wider screens are removed from the menu.
  - Tables that turn into cards on small screens (stock quantities by color and size in the product create and edit forms).
  - Adaptive buyer and seller orders, checkout (order summary, card form), payment success page, cart, favorites, profile and the review filter panel.
  - A centered 404 page and long values (emails, phone numbers, addresses) that never overflow their blocks.
- 📄 Info pages: About, Prices, Contacts (with a contact form) and a custom 404 page.
- 🔔 Notifications and shared confirm-delete modals.

## 🛠️ Quick Start (Installation and Launch)

To run the project locally, follow these steps:

### 1. Clone the repository
```bash
git clone https://github.com/romansif/Clothes-Store.git
cd Clothes-Store
```

### 2. Install dependencies
```bash
pnpm install
```

### 3. Environment variables
Create a `.env` file for the backend (it is git-ignored, never commit it). Use a separate random value for every secret:

```env
# Server
PORT=3000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173   # also used for links in emails, e.g. /conversation/<id>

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

On Render, set the same variables in the service's Environment settings and set `NODE_ENV=production`.

### 4. Database
Run the SQL files from the backend in the Supabase SQL editor, in this order:

1. The base schema (users, products, orders, order items, ...).
2. The order status migration (new statuses, date columns, `recompute_order`, sales statistics functions).
3. The chat migration (`conversations` and `messages` tables, indexes and constraints).

Image uploads (products, avatars, reviews, chat messages) go to Supabase Storage.

### 5. Launch in development mode
Both the backend and frontend are launched:
```bash
pnpm run dev
```

## 📦 Production Build

To build an optimized project for deployment:
```bash
pnpm run build
```
The backend is bundled by esbuild into `dist/server.js`.

Verify the locally built version:
```bash
pnpm run preview
```

## 🧱 Project structure

The frontend follows Feature-Sliced Design:

```
src/
├── app/        # app setup: router, layouts, global styles, providers
├── pages/      # route-level pages (home, catalog, product, conversation, ...)
├── widgets/    # large self-contained blocks (navigation, footer, chat window, conversation list)
├── features/   # user actions (orders, login-auth, product-form, send-message, ...)
├── entities/   # business entities (product, order item, review, conversation, message, ...)
└── shared/     # UI kit, API client, utilities, i18n
```

Check layer rules with Steiger:
```bash
pnpm exec steiger src
```
