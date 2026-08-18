# Honda BigWing Vizag

A premium, minimalistic website for Honda BigWing Vizag, a premium motorcycle dealership in Visakhapatnam, India.

## Tech Stack

- **React 18** + **TypeScript**
- **Vite 5** - Build tool and dev server
- **Tailwind CSS 3** - Styling
- **React Router DOM 6** - Client-side routing
- **react-helmet-async** - SEO meta tag management

## Design

- Black / white / dark charcoal with subtle Honda red accents
- Minimal UI with generous whitespace
- Large cinematic photography
- Modern Inter typography
- Smooth, subtle animations
- Fully responsive (desktop + mobile)

## Project Structure

```
bigwing/
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
├── tsconfig.node.json
├── public/
│   └── favicon.svg
└── src/
    ├── main.tsx              # Entry point (BrowserRouter + HelmetProvider)
    ├── App.tsx               # Routes
    ├── index.css            # Tailwind + custom styles
    ├── components/
    │   ├── Header.tsx        # Nav with logo, links, social icons, CTA
    │   ├── Footer.tsx        # Footer with links and contact
    │   ├── FloatingButtons.tsx # Mobile WhatsApp/Phone FABs
    │   ├── Layout.tsx        # Layout wrapper (Header + Outlet + Footer)
    │   ├── MotorcycleCard.tsx # Reusable motorcycle card
    │   ├── ScrollToTop.tsx   # Scroll reset on route change
    │   └── SEO.tsx           # Meta tag manager
    ├── data/
    │   ├── motorcycles.ts   # Motorcycle data (add/remove bikes here)
    │   └── siteConfig.ts     # Site config (phone, address, hours, nav)
    └── pages/
        ├── Home.tsx          # Full-screen cinematic hero
        ├── Motorcycles.tsx   # 3-column grid listing
        ├── MotorcycleDetail.tsx # Hero + specs + gallery + CTA
        ├── Services.tsx      # Authorized service info + map
        ├── About.tsx         # Dealership story + photos
        └── Contact.tsx       # Contact info + map + CTA
```

## Adding/Removing Motorcycles

Edit `src/data/motorcycles.ts`. Each motorcycle object includes:

```typescript
{
  id: string;           // URL slug
  name: string;         // Display name
  tagline: string;       // Short tagline
  category: string;      // e.g. "Naked", "Sports", "Adventure"
  description: string;   // Full description
  heroImage: string;     // Large hero image URL
  thumbnail: string;     // Grid thumbnail URL
  gallery: string[];     // Gallery image URLs
  specs: { label: string; value: string }[]; // Specifications
  priceRange: string;   // Price range display
}
```

The UI automatically renders all motorcycles from this array. No UI code changes needed.

## Updating Contact Info

Edit `src/data/siteConfig.ts` to update phone, WhatsApp, address, hours, Instagram, email, and Google Maps embed URL.

## Commands

```bash
npm install      # Install dependencies
npm run dev      # Start dev server (http://localhost:5173)
npm run build    # Production build to /dist
npm run preview  # Preview production build