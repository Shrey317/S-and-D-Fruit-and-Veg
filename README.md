# 🥬 S & D Fruit and Veg

A **production-quality full-stack e-commerce website** for S & D Fruit and Veg — a local fresh produce business in Lenasia, South Africa. Built with the latest Next.js App Router, server actions, and a modern UI component library.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Prisma](https://img.shields.io/badge/Prisma-7-2D3748?logo=prisma)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?logo=tailwindcss)

---

## ✨ Features

### 🛍️ Customer Storefront
- **Homepage** — Hero banner, trust indicators, featured products, categories, delivery info, opening hours, and contact section
- **Product Catalog** — Browse by category, search, sort, and filter with sidebar controls
- **Product Detail** — Image gallery, pricing, stock badges, related products, WhatsApp enquiry
- **Shopping Cart** — Persistent slide-in cart drawer (Zustand + localStorage)
- **Checkout** — 3-step flow: Fulfillment (pickup/delivery) → Review → Payment (simulated)
- **Customer Account** — Order history, address book (CRUD), favourites, profile management

### 🔐 Authentication
- **NextAuth v5** with JWT strategy and credentials provider
- Role-based access control (CUSTOMER / ADMIN)
- Route protection via middleware

### 🛠️ Admin Dashboard
- **Dashboard** — Stats overview (products, orders, pending, out-of-stock) and recent orders
- **Product Management** — Full CRUD with Cloudinary image URLs
- **Order Management** — View orders, update status inline
- **Banners** — Manage promotional banners
- **Settings** — Business info, opening hours, contact details

### 📱 Design & UX
- Fully responsive (mobile-first)
- Framer Motion animations
- Brand-themed UI (Playfair Display + Inter fonts, green/orange/cream palette)
- WhatsApp floating action button
- Shadcn UI components with custom styling
- Toast notifications (Sonner)

---

## 🏗️ Tech Stack

| Layer           | Technology                                  |
| --------------- | ------------------------------------------- |
| **Framework**   | Next.js 16 (App Router, Server Actions)     |
| **Language**     | TypeScript 5                                |
| **Styling**     | Tailwind CSS 4, Shadcn UI                   |
| **Database**    | PostgreSQL (Neon) + Prisma ORM 7            |
| **Auth**        | NextAuth v5 (JWT, Credentials)              |
| **Animations**  | Framer Motion                               |
| **State**       | Zustand (cart), React Hook Form + Zod       |
| **Email**       | Resend                                      |
| **Images**      | Cloudinary                                  |
| **Icons**       | Lucide React                                |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ (LTS recommended)
- **npm** 9+
- A **Neon** PostgreSQL database ([neon.tech](https://neon.tech))
- A **Cloudinary** account ([cloudinary.com](https://cloudinary.com))
- A **Resend** account ([resend.com](https://resend.com)) — optional, for emails

### 1. Clone & Install

```bash
git clone <your-repo-url>
cd sd-fruit-and-veg
npm install
```

### 2. Configure Environment

Copy the example environment file and fill in your values:

```bash
cp .env.example .env
```

| Variable                              | Description                                |
| ------------------------------------- | ------------------------------------------ |
| `DATABASE_URL`                        | Neon pooled connection string              |
| `DIRECT_URL`                          | Neon direct connection string              |
| `AUTH_SECRET`                         | Random secret for NextAuth (`openssl rand -base64 32`) |
| `AUTH_URL`                            | App URL (e.g. `http://localhost:3000`)      |
| `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`   | Your Cloudinary cloud name                 |
| `CLOUDINARY_API_KEY`                  | Cloudinary API key                         |
| `CLOUDINARY_API_SECRET`               | Cloudinary API secret                      |
| `RESEND_API_KEY`                      | Resend API key                             |
| `RESEND_FROM_EMAIL`                   | Sender email address                       |
| `NEXT_PUBLIC_APP_URL`                 | Public app URL                             |
| `NEXT_PUBLIC_WHATSAPP_NUMBER`         | WhatsApp phone number for enquiries        |

### 3. Set Up Database

Push the Prisma schema to your Neon database and seed it with sample data:

```bash
# Push schema to database
npm run db:push

# Seed with sample data (admin, products, categories, etc.)
npm run db:seed
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Test Accounts (from seed data)

| Role     | Email                        | Password       |
| -------- | ---------------------------- | -------------- |
| Admin    | admin@sdfruitandveg.co.za    | Admin@123      |
| Customer | test@customer.co.za          | Customer@123   |

---

## 📁 Project Structure

```
sd-fruit-and-veg/
├── app/
│   ├── (admin)/           # Admin dashboard routes
│   ├── (auth)/            # Login & register pages
│   ├── (customer)/        # Account, checkout routes
│   ├── (public)/          # Homepage, products, about, contact
│   ├── api/               # API routes (auth, upload)
│   ├── layout.tsx         # Root layout (fonts, toaster)
│   ├── robots.ts          # Dynamic robots.txt
│   └── sitemap.ts         # Dynamic sitemap
├── components/
│   ├── admin/             # Admin-specific components
│   ├── layout/            # Navbar, footer, mobile nav, WhatsApp FAB
│   ├── storefront/        # Product cards, hero, filters, cart drawer
│   ├── forms/             # Shared form components
│   └── ui/                # Shadcn UI primitives
├── features/
│   ├── auth/              # Auth helpers
│   ├── cart/              # Zustand cart store
│   ├── checkout/          # Multi-step checkout components
│   └── ...
├── lib/
│   ├── db.ts              # Prisma client singleton
│   ├── utils.ts           # Helpers (cn, formatPrice, etc.)
│   ├── validations/       # Zod schemas
│   ├── cloudinary.ts      # Cloudinary config
│   └── resend.ts          # Resend email client
├── prisma/
│   ├── schema.prisma      # Database schema
│   └── seed.ts            # Seed data
├── server/
│   ├── actions/           # Server actions (auth, products, orders, etc.)
│   ├── data/              # Data access layer (DB queries)
│   └── services/          # Business logic (email service)
└── types/                 # Global TypeScript types
```

---

## 🧪 Scripts

| Command            | Description                                 |
| ------------------ | ------------------------------------------- |
| `npm run dev`      | Start development server (Turbopack)        |
| `npm run build`    | Production build                            |
| `npm run start`    | Start production server                     |
| `npm run lint`     | Run ESLint                                  |
| `npm run db:push`  | Push Prisma schema to database              |
| `npm run db:seed`  | Seed database with sample data              |
| `npm run db:reset` | Reset database and re-seed                  |

---

## 🌐 Deployment

This project is optimized for deployment on **Vercel**:

1. Push your code to GitHub
2. Import the project on [vercel.com](https://vercel.com)
3. Set all environment variables in the Vercel dashboard
4. Vercel will automatically detect Next.js and configure the build

> **Note:** The `postinstall` script runs `prisma generate` automatically during deployment.

---

## 📝 Notes

- **Payment is simulated** — The checkout payment step uses a dummy form with a 2-second processing delay. No real card data is processed. This is clearly indicated to users with a test mode notice.
- **Cloudinary images** — Product images are stored as Cloudinary URLs. The admin product form accepts image URLs directly.
- **Email** — Order confirmation emails are sent via Resend. If `RESEND_API_KEY` is not configured, email sending will fail silently.

---

## 📄 License

Private — All rights reserved.
