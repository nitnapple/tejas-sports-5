# 🏏 Tejas Sports — Premium Cricket Gear Store

A modern, responsive Next.js 14 frontend demo for a cricket equipment store.

## Tech Stack
- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS** (amber/honey glow theme)
- **Google Fonts** — Bebas Neue (display) + DM Sans (body)

## Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000)

## Pages

| Route | Description |
|-------|-------------|
| `/` | Storefront homepage with hero, event banner, trust bar, product grid |
| `/event-registration` | Tournament registration form with mock GST calculation |

## Key Features

### Storefront (`app/page.tsx`)
- Animated hero with shimmer text and stats
- Event banner linking to registration page
- Trust / feature bar (shipping, returns, etc.)
- Product grid with category filter + search
- Product cards with add-to-cart, discount badges, star ratings

### Shopping Cart
- Persistent cart state via React Context (`lib/CartContext.tsx`)
- Slide-in cart drawer from the right
- Quantity controls, remove item, clear cart
- GST (18%) calculation in cart
- Mock "Checkout with Razorpay" button

### Event Registration (`app/event-registration/page.tsx`)
- Full name, age validation
- Photo upload with live preview
- 12-digit Aadhar number input
- Trial location dropdown (4 Delhi venues)
- Registration fee + GST breakdown (₹999 + 18% = ₹1,179)
- Mock Razorpay pay button

## Mock Data
All data is hardcoded in `lib/mockData.ts`:
- 12 cricket-specific products across 6 categories
- No API calls, no database, no server actions

## Design System
- **Theme**: Dark pitch background with amber/honey glow accents
- **Fonts**: Bebas Neue (headings) + DM Sans (body)
- **Animations**: Fade-up reveals, shimmer text, ticker tape, pulse glow
- **Color**: CSS custom properties for amber variants
