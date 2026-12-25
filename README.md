# MOONBEAM – Artisan Homemade Bakery Website

A complete, responsive redevelopment of the **MOONBEAM** business website for **Kelaniya, Sri Lanka**, preserving authentic brand identity, product offerings, original photography, delivery information, and seamless WhatsApp ordering.

## Authentic Business Overview

- **Brand:** MOONBEAM (`MOONBEAM – Baked with Love!`)
- **Location:** Kelaniya, Sri Lanka
- **WhatsApp Orders:** `+94 76 227 6197` ([wa.me/94762276197](https://wa.me/94762276197))
- **Offerings:**
  - **Cakes & Sweet Treats:** Birthday Cakes, Butter Cake, Swiss Roll, Chocolate Cake, Dates Cake, Coconut Cake, Ribbon Cake, Wedding Rich Cake, Love Cake, Cupcakes, Brownies, Cookies, and custom orders.
  - **Savoury Treats:** Fish Rolls, Chicken Rolls, Fish Cutlets, Chicken Cutlets, Fish Patties, Chicken Patties, Egg Patties, Sandwiches.
  - **Mirror Deco Creations:** Custom decorative pieces for special celebrations.
- **Delivery & Collection:** Delivery available around Kelaniya; collection from a nearby collection point can also be arranged via WhatsApp.

## Technology Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 6
- **Styling:** Tailwind CSS v4 + shadcn/ui-pattern UI primitives (`class-variance-authority`, `clsx`, `tailwind-merge`, `@radix-ui/react-dialog`)
- **Animation:** Framer Motion (respecting `prefers-reduced-motion`)
- **Icons:** Lucide React

## Project Structure

```text
public/
  images/
    hero/       # Authentic MOONBEAM logo & original showcase banner
    products/   # Authentic Slide-1 product photographs (optimized WebP)
    gallery/    # Authentic Slide-2 showcase & gallery photographs (optimized WebP)
  _headers      # Cloudflare Pages security & caching headers
  robots.txt
  sitemap.xml
src/
  components/
    ui/         # Reusable button, badge, card, and accessible dialog primitives
    ...         # Modular sections (Navbar, Hero, FeaturedProducts, Categories, SpecialCreations, Gallery, About, WhyChooseUs, Delivery, Contact, Footer, FloatingWhatsApp)
  data/
    moonbeam.ts # Authentic content, product listings, and WhatsApp URL builder
```

## Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

## Type Checking & Production Build

```bash
# Run TypeScript compiler checks
npx tsc -b --noEmit

# Build optimized production bundle to dist/
npm run build

# Preview production build locally
npm run preview
```

## Deployment (Cloudflare Pages – Free Plan)

1. Push this repository to GitHub (`moonbeam-website`).
2. In the Cloudflare Dashboard, open **Workers & Pages -> Create -> Pages -> Connect to Git** and select `moonbeam-website`.
3. Configure the build settings:
   - **Framework preset:** Vite
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Enable automatic deployments from the production branch (`main`).
5. Target production URL: `https://moonbeam-website.pages.dev`

### Portability Note

The codebase is pure static React + Vite with no vendor-locked runtime APIs, making it directly portable to other static hosts in the future.
