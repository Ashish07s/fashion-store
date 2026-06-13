# revalsys — Fashion Store

A clean, professional fashion e-commerce storefront built with **Next.js 14 App Router**, **TypeScript**, and **Tailwind CSS**. Integrates with the Shopify Storefront API and falls back to polished mock data when no credentials are provided.

---

## Features

| Page | Description |
|------|-------------|
| **Home** | Hero section, featured products, editorial banner, category grid |
| **Products** | Full listing with live search and category filters |
| **Product Detail** | Image, description, price, add-to-cart, Shop Now → Shopify |
| **Cart** | Add / remove / update quantity; persisted in `localStorage` |
| **Login** | Email + password form with validation; Continue as Guest |
| **About / Contact** | Brand story, values, stats, contact form |

---

## Tech Stack

- **Next.js 14** — App Router, file-based routing, metadata API
- **TypeScript** — strict mode, full type coverage
- **Tailwind CSS** — utility-first, responsive, no custom CSS files needed
- **Context API** — cart state with `useReducer`
- **Shopify Storefront API** — GraphQL, degrades gracefully to mock data
- **Lucide React** — icons

---

## Project Structure

```
fashion-store/
├── app/
│   ├── layout.tsx          # Root layout (Navbar, Footer, CartProvider)
│   ├── page.tsx            # Home page
│   ├── globals.css
│   ├── loading.tsx         # Global loading skeleton
│   ├── not-found.tsx       # 404 page
│   ├── about/
│   │   └── page.tsx        # About + Contact page
│   ├── cart/
│   │   └── page.tsx        # Cart page
│   ├── login/
│   │   ├── layout.tsx      # Login metadata
│   │   └── page.tsx        # Login form
│   └── products/
│       ├── page.tsx        # Product listing + search + filters
│       └── [id]/
│           └── page.tsx    # Product detail
├── components/
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   ├── ProductCard.tsx
│   └── SearchBar.tsx
├── context/
│   └── CartContext.tsx     # Cart state (Context API + useReducer)
├── lib/
│   └── shopify.ts          # Storefront API + mock data
├── types/
│   └── index.ts            # TypeScript interfaces
├── .env.local.example
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

```bash
cp .env.local.example .env.local
```

Edit `.env.local` and add your Shopify credentials:

```env
NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN=your-store.myshopify.com
NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN=your_token_here
```

> **No Shopify account?** Leave the env file blank — the app uses 8 curated mock products automatically.

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Shopify Setup (optional)

1. Go to **Shopify Admin → Apps → Develop apps**
2. Create a new app and enable **Storefront API access**
3. Grant these scopes:
   - `unauthenticated_read_product_listings`
   - `unauthenticated_read_product_inventory`
4. Copy the **Storefront API access token** into `.env.local`

---

## SEO

Each page exports a `metadata` object using Next.js's **Metadata API**:

```ts
export const metadata: Metadata = {
  title: "Page Title",
  description: "Page description for search engines.",
};
```

The root layout defines a title template (`%s | revalsys`) so every page title is automatically suffixed.

---

## Cart Persistence

Cart state is stored in `localStorage` under the key `fashion-cart`. The `CartProvider` loads it on mount and syncs on every change — no server needed.

---

## Customisation Tips

| What | Where |
|------|-------|
| Brand name | Search `revalsys` across all files |
| Colour palette | `tailwind.config.js` — extend `stone` with your brand colours |
| Mock products | `lib/shopify.ts` → `getMockProducts()` |
| Hero copy | `components/Hero.tsx` |
| Navigation links | `components/Navbar.tsx` |

---

## Scripts

```bash
npm run dev      # Start dev server (localhost:3000)
npm run build    # Production build
npm run start    # Serve production build
npm run lint     # ESLint
```

---

## License

MIT
