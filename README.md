# My Dream Place

A full-stack hotel discovery, destination inspiration, and stay booking web application built with the MERN stack (MongoDB, Express.js, React, Node.js).

## Table of Contents

- [Features](#features)
- [Tech Stack & Everything Used](#tech-stack--everything-used)
  - [Frontend Dependencies (`client/`)](#frontend-dependencies-client)
  - [Backend Dependencies (`server/`)](#backend-dependencies-server)
  - [External Services, APIs & Fonts](#external-services-apis--fonts)
  - [Deployment & Infrastructure](#deployment--infrastructure)
- [Project Structure](#project-structure)
- [Database Models](#database-models)
- [API Endpoints](#api-endpoints)
- [Environment Variables](#environment-variables)
- [Getting Started (Local Development)](#getting-started-local-development)
- [Database Seeding](#database-seeding)
- [Deployment](#deployment)

---

## Features

- **Home & Travel Discovery:** Hero landing page with glassmorphic search bar, curated destination Bento Grid (Kyoto, Bali, Goa, Paris, Santorini), quick browse chips across 28 Indian states, plus `/discover`, `/activities`, `/about`, `/contact`, and `/destination/:slug` pages.
- **Stay Search, Filtering & Interactive Map (`/search`):**
  - Infinite-scroll pagination powered by TanStack React Query (`useInfiniteQuery`) and `react-intersection-observer`, with debounced search (`lodash.debounce`).
  - Filter by city, state, stay category (`Luxury`, `Resorts`, `Boutique`, `Heritage`, `Business`, `Beachfront`), perks/facilities, guest capacity, price, star rating, and date range.
  - Interactive stay image carousels with Swiper and map view with Leaflet / React Leaflet price pins, OpenStreetMap tiles, and Open-Meteo geocoding fallback.
  - Browser-persisted wishlist (`localStorage`).
- **Stay Details, Cart & Checkout:**
  - Detailed listing view (`/product/:slug`), cart management (`/cart`), and checkout (`/payment`).
  - Promo code support at checkout: `DREAM25` (25% off), `WEEKEND25` (25% off), and `DREAMBANK` (20% off).
  - Dual payment options: **Card payment** via Stripe PaymentIntents and **Pay at Property** reservation flow, followed by `/thank-you` and `/user/your-order`.
- **Authentication & Role-Based Dashboards:**
  - JWT-based user and admin authentication (`/register`, `/login`, `/admin-login`) with bcrypt password hashing.
  - One-click **Demo User** session (`POST /auth/api/demo-login`).
  - Protected **User Dashboard** (`/user`, `/user/your-order`) and **Admin Dashboard** (`/admin` for creating/updating listings, managing categories, and viewing bookings).
- **Media Upload & Seeding:**
  - Multi-image listing uploads handled via `express-fileupload` and stored on Cloudinary.
  - Faker-powered seed scripts to generate demo stays and 5,000+ Indian hotel listings across 28 states.

---

## Tech Stack & Everything Used

### Frontend Dependencies (`client/`)

| Category | Packages / Tools | Purpose |
| --- | --- | --- |
| **Core & Build** | `react` (`^18.3.1`), `react-dom` (`^18.3.1`), `vite` (`^5.4.10`), `@vitejs/plugin-react` (`^4.3.3`) | React 18 UI runtime and Vite dev server / bundler |
| **Routing** | `react-router-dom` (`^6.28.0`) | Client-side routing and protected user/admin route guards |
| **Data Fetching & State** | `@tanstack/react-query` (`^5.107.1`), `axios` (`^1.7.7`), `lodash.debounce` (`^4.0.8`), React Context (`AuthProvider`, `SearchProvider`, `CartProvider`, `BookingProvider`) | Infinite queries, API requests, debounced search, and global app state |
| **Styling & UI Primitives** | `tailwindcss` (`^3.4.14`), `postcss` (`^8.4.47`), `autoprefixer` (`^10.4.20`), `clsx` (`^2.1.1`), `tailwind-merge` (`^3.7.0`), `class-variance-authority` (`^0.7.1`), `@radix-ui/react-slot` (`^1.5.0`) | Utility-first styling and composable variant-based UI components (`Button`) |
| **Icons & Carousels** | `lucide-react` (`^1.73.0`), `react-icons` (`^5.3.0`), `swiper` (`^14.4.0`), `react-multi-carousel` (`^2.8.5`), `react-dropdown` (`^1.11.0`) | UI iconography, card photo sliders, and dropdown controls |
| **Animation & Notifications** | `framer-motion` (`^14.14.0`), `react-hot-toast` (`^2.6.1`), `react-toastify` (`^10.0.6`), `react-confetti` (`^6.1.0`), `react-intersection-observer` (`^11.0.1`) | Page/card motion, toast notifications, booking celebration confetti, and scroll triggers |
| **Maps & Date Selection** | `leaflet` (`^1.9.4`), `react-leaflet` (`^4.2.1`), `react-datepicker` (`^7.5.0`) | Interactive hotel price map and check-in/check-out date selection |
| **Payments & Utilities** | `@stripe/react-stripe-js` (`^3.0.0`), `@stripe/stripe-js` (`^5.2.0`), `react-stripe-checkout` (`^2.6.3`), `slugify` (`^1.6.6`) | Stripe Elements card checkout and URL slug utilities |
| **Linting** | `eslint` (`^9.13.0`), `@eslint/js` (`^9.13.0`), `eslint-plugin-react` (`^7.37.2`), `eslint-plugin-react-hooks` (`^5.0.0`), `eslint-plugin-react-refresh` (`^0.4.14`), `globals` (`^15.11.0`) | Code quality and React lint rules |

### Backend Dependencies (`server/`)

| Category | Packages / Tools | Purpose |
| --- | --- | --- |
| **Runtime & Server** | Node.js (ESM), `express` (`^4.21.1`), `cors` (`^2.8.5`), `body-parser` (`^1.20.3`), `morgan` (`^1.10.0`), `dotenv` (`^16.4.5`) | REST API server, CORS, HTTP request logging, and environment config |
| **Database & ODM** | MongoDB, `mongoose` (`^8.8.1`) | Database connection, schemas, and indexed queries |
| **Authentication & Security** | `jsonwebtoken` (`^9.0.2`), `bcryptjs` (`^2.4.3`), Node `node:crypto` | JWT token signing/verification and password hashing |
| **Payments** | `stripe` (`^17.4.0`) | Server-side Stripe PaymentIntent creation |
| **Media & File Uploads** | `express-fileupload` (`^1.5.1`), `cloudinary` (`^2.5.1`) | Multipart temp-file parsing and Cloudinary image hosting |
| **Utilities & Seeding** | `slugify` (`^1.6.6`), `@faker-js/faker` (`^9.9.0`), `nodemon` (`^3.1.7`) | Slug generation, realistic dataset seeding, and dev hot-reloading |

### External Services, APIs & Fonts

- **MongoDB Atlas** (production) / local MongoDB (`mongodb://127.0.0.1:27017/my-dream-place`)
- **Stripe API** (`PaymentIntents` + `CardElement`) for card checkout
- **Cloudinary** for uploaded property images
- **OpenStreetMap** (`tile.openstreetmap.org`) for Leaflet map tiles
- **Open-Meteo Geocoding API** (`geocoding-api.open-meteo.com/v1/search`) for resolving city coordinates on the map
- **Unsplash** for curated destination and seeded hotel photography, alongside local static assets in `client/public/demo/` and `client/src/assets/`
- **Google Fonts** (`Inter`) loaded in `client/src/index.css`

### Deployment & Infrastructure

- **Vercel** (`client/vercel.json` with SPA rewrites to `/index.html`) for hosting the React/Vite frontend
- **Render** (`render.yaml`) for hosting the Express API (`my-dream-place-api`) with a `/health` check endpoint

---

## Project Structure

```text
my-Dream-Place/
├── DEPLOY.md                        # Production deployment instructions (Render + Vercel + Atlas)
├── render.yaml                      # Render Blueprint for the Express API service
├── client/                          # React + Vite + Tailwind CSS frontend
│   ├── .env.example                 # Frontend environment variable template
│   ├── index.html                   # App HTML entry point
│   ├── package.json                 # Frontend scripts and dependencies
│   ├── tailwind.config.js           # Tailwind CSS configuration
│   ├── postcss.config.js            # PostCSS configuration
│   ├── eslint.config.js             # ESLint flat configuration
│   ├── vite.config.js               # Vite configuration
│   ├── vercel.json                  # Vercel SPA rewrite rules
│   ├── public/                      # Favicon and static demo images
│   └── src/
│       ├── App.jsx                  # Route definitions and page transitions
│       ├── main.jsx                 # React root, QueryClient, Stripe, and Context providers
│       ├── index.css                # Global styles, Tailwind directives, search & map styles
│       ├── assets/                  # SVG patterns, logos, and local imagery
│       ├── components/              # Navbar, Footer, Home, Product, Search, Routes, UI components
│       ├── context/                 # Auth, Search, Cart, and Booking context providers
│       ├── data/                    # Indian states list for browse chips
│       ├── lib/                     # Tailwind class merge helper (cn)
│       └── pages/                   # Public, Checkout, User, Admin, and Destination Guide pages
└── server/                          # Node.js + Express + Mongoose backend
    ├── .env.example                 # Backend environment variable template
    ├── index.js                     # Express app setup, middleware, /health, and route mounting
    ├── package.json                 # Backend scripts and dependencies
    ├── seed.js                      # 5,000-listing Indian hotels seed script
    ├── scripts/
    │   ├── seedHotels.js            # Curated global & Indian demo hotels seed script
    │   └── seedIndianHotels.js      # State-wise Indian hotel inventory seed script
    └── src/
        ├── config/                  # MongoDB connection (db.js) & Cloudinary config
        ├── controller/              # Route controllers (User, Post, Category, Booking, Contribute)
        ├── middlewares/             # JWT auth & admin guards (requireSignIn, isAdmin)
        ├── models/                  # Mongoose schemas (User, Post, Hotel, Category, Booking, Contribute)
        └── routes/                  # Express routers (User, Post, Category, Booking, Contribute)
```

---

## Database Models

- **`User`** (`server/src/models/User.js`): `name`, `email`, `password` (bcrypt-hashed), `role` (`"user"` | `"admin"`), `isDemo`, `resetToken`, `resetTokenExpiration`.
- **`Post`** (`server/src/models/Post.js`): Stay detail records (`title`, `hotelLocation`, `city`, `description`, `category`, `images` [1–3], `slug`, `isAvailable`, `isDemo`, `guest`, `price`, `rating`, `nearArea`, `facilities`).
- **`Hotel`** (`server/src/models/Hotel.js`): Search-indexed hotel catalog (`name`, `city`, `locality`, `starRating`, `guestRating`, `reviewCount`, `category`, `pricePerNight`, `originalPrice`, `taxesAndFees`, `images`, `perks`, `promoTag`, `slug`, `country`, `state`, `seedBatch`, `description`, `guestCapacity`, `postId`, `isAvailable`).
- **`Category`** (`server/src/models/Category.js`): `name`, `slug`.
- **`Booking`** (`server/src/models/Booking.js`): `user`, `post`, `bookingDate`, `checkOutDate`, `status` (`"pending"` | `"completed"` | `"cancelled"`), `paymentStatus` (`"unpaid"` | `"paid"`), `paymentMethod` (`"card"` | `"property"`), `transactionId`.
- **`Contribute`** (`server/src/models/Contribute.js`): Community contribution schema (`title`, `description`, `image`, `category`, `postedBy`, `createdAt`, `views`).

---

## API Endpoints

Mounted in `server/index.js`:

| Prefix / Path | Description |
| --- | --- |
| `GET /` | Basic welcome response |
| `GET /health` | Server & MongoDB connection health check (`200` connected / `503` degraded) |
| `GET /api/hotels` | Search, filter, and paginate hotel stays |
| `GET /api/hotels/suggestions` | Autocomplete destination/hotel suggestions |
| `/auth/api/*` | User registration (`/register`), login (`/login`), demo login (`/demo-login`), profile (`/user`), auth checks (`/user-auth`, `/admin-auth`) |
| `/api/post/*` | Create, read, update, delete, filter, popular, and related stay posts |
| `/api/category/*` | Create, list, update, delete, and select stay categories |
| `/api/booking/*` | Search bookings, Stripe payment intent (`/create-payment-intent`), availability updates, booking creation, and listing |

---

## Environment Variables

### Backend (`server/.env`)

Copy `server/.env.example` to `server/.env` and configure:

```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/my-dream-place
JWT_SECRET=replace-with-a-long-random-secret
STRIPE_SECRET_KEY=sk_test_replace_me
CLOUDINARY_CLOUD_NAME=replace_me
CLOUDINARY_API_KEY=replace_me
CLOUDINARY_API_SECRET=replace_me
```

### Frontend (`client/.env`)

Copy `client/.env.example` to `client/.env` and configure:

```env
VITE_BASE_URL=http://localhost:3000
VITE_STRIPE_PUBLISHABLE_KEY=
VITE_DEMO_EMAIL=
VITE_DEMO_PASSWORD=
```

> **Note:** `client/src/main.jsx` includes a fallback Stripe test publishable key, and `client/src/pages/SearchResults.jsx` falls back to `https://my-dream-place.onrender.com` if `VITE_BASE_URL` is unset. Set `VITE_BASE_URL=http://localhost:3000` for local development.

---

## Getting Started (Local Development)

### Prerequisites

- Node.js (v18+ recommended) and npm
- MongoDB (local instance or MongoDB Atlas cluster)

### 1. Clone the repository

```bash
git clone https://github.com/adya177/my-Dream-Place.git
cd my-Dream-Place
```

### 2. Start the Backend (`server`)

```bash
cd server
npm install
cp .env.example .env   # On Windows PowerShell: Copy-Item .env.example .env
npm run dev            # Runs with nodemon on http://localhost:3000
```

For production start:

```bash
npm start
```

### 3. Start the Frontend (`client`)

In a second terminal:

```bash
cd client
npm install
cp .env.example .env   # Set VITE_BASE_URL=http://localhost:3000
npm run dev            # Runs Vite dev server
```

Other frontend scripts in `client/package.json`:

```bash
npm run build          # Production build via Vite
npm run preview        # Preview the production build locally
npm run lint           # Run ESLint across the client source
```

---

## Database Seeding

Run from the `server/` directory after configuring `MONGODB_URI` in `server/.env`:

| Command | Script | Description |
| --- | --- | --- |
| `npm run seed:all` | `node seed.js` | Seeds 5,000 Indian hotel & post records across 28 states |
| `npm run seed:demo` / `npm run seed:hotels` | `node scripts/seedHotels.js` | Seeds curated Indian and international demo hotels |
| `npm run seed:india` | `node scripts/seedIndianHotels.js` | Seeds state-wise Indian hotel listings |

---

## Deployment

See [DEPLOY.md](DEPLOY.md) for full deployment instructions:

1. **Database:** Provision a MongoDB Atlas cluster and configure network access.
2. **Backend (Render):** Deploy using `render.yaml` (`rootDir: server`, `npm install`, `npm start`, health check at `/health`) with `MONGODB_URI` and `JWT_SECRET`.
3. **Frontend (Vercel):** Deploy `client/` with `VITE_BASE_URL` pointing to the deployed Render API URL (no trailing slash). `client/vercel.json` handles SPA route rewrites.
