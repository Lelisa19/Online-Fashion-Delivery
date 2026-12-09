# Laloo Online Fashion Delivery (`test-app`)

A front-end e-commerce storefront prototype built with React, React Router, and Vite. It showcases a multi-category online store with promotional sections, category browsing, and a persistent client-side shopping cart.

## Purpose & Features

- **Storefront Home Page (`/`)**: Displays a promotional hero banner, a 8-category grid, Flash Sale, New Arrivals, Trending Now, Best Sellers, and service guarantee highlights.
- **New Arrivals (`/new`)**: Lists newly added products with sale/new badges and quick links to categories.
- **Category Pages (`/category/:categorySlug`)**: Displays category descriptions, common material tags, and products for:
  - Men's Fashion (`men`)
  - Women's Fashion (`women`)
  - Electronics (`electronics`)
  - Home & Living (`home`)
  - Beauty & Care (`beauty`)
  - Shoes (`shoes`)
  - Accessories (`accessories`)
  - Sports (`sports`)
- **Shopping Cart (`/cart`)**: Client-side cart state powered by React Context (`CartContext`) and saved in `localStorage` under `"cart"`. Supports adding items, updating quantities, removing items, and calculating subtotal, shipping (free over `$50`, otherwise `$5.99`), 8% tax, and order total.
- **About Page (`/about`)**: Brand story, mission, featured categories, and customer value highlights.

## Tech Stack

- **React** (`^19.2.0`) & **React DOM** (`^19.2.0`)
- **React Router DOM** (`^7.10.1`)
- **Vite** (`^7.2.4`) with `@vitejs/plugin-react`
- **ESLint** (`^9.39.1`)
- Listed in `package.json` (currently unused in `src/`): `axios`, `react-icons`

## Project Structure

```text
├── public/
│   └── images/lalisa.jpg          # Store logo
├── src/
│   ├── components/
│   │   ├── CategoryGrid/          # 8-category navigation cards
│   │   ├── Footer/                # Footer links, contact info, newsletter UI
│   │   ├── HeroSection/           # Top promo banner and store stats
│   │   ├── Navbar/                # Sticky navigation, dropdown menu, cart badge
│   │   ├── ProductCard/           # Card used on New Arrivals & Category pages
│   │   └── ProductGrid/           # Grid & items used on HomePage
│   ├── contexts/
│   │   └── CartContext.jsx        # Cart state + localStorage persistence
│   ├── data/
│   │   └── Data.jsx               # Static product catalog and category helpers
│   ├── pages/
│   │   ├── About/                 # /about page
│   │   ├── Account/               # Placeholder AccountPage (not yet routed)
│   │   ├── CartPage/              # /cart page
│   │   ├── Category/              # Category listing page
│   │   ├── HomePage/              # / landing page
│   │   └── NewArrivals/           # /new page
│   ├── App.jsx                    # Router and page layout
│   └── main.jsx                   # React root + CartProvider
├── index.html
├── package.json
└── vite.config.js
```

## Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the development server**
   ```bash
   npm run dev
   ```

3. **Build for production**
   ```bash
   npm run build
   ```

4. **Preview production build / run linter**
   ```bash
   npm run preview
   npm run lint
   ```

## Known Prototype Limitations

- Product data is mocked locally in `src/data/Data.jsx` (no backend/API integration yet).
- Static category routes in `src/App.jsx` pass a `category` prop while `CategoryPage.jsx` reads `useParams().categorySlug`, leaving those routes empty until unified.
- Routes for `/account`, `/product/:id`, `/sale`, `/trending`, `/bestsellers`, and footer help links are not wired up yet.
- Quick View, Wishlist, Newsletter subscription, and Checkout buttons are UI placeholders.