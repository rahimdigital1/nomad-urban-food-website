# NOMAD URBAN FOOD — Website Design Spec
**Date:** 2026-06-19  
**Project:** `nomad-urban-food-website`  
**Art direction:** Dark Cinematic (Option A)

---

## 1. Business Context

| Field | Value |
|---|---|
| Name | Nomad Urban Food Restaurante |
| Address | Carrer dels Mariners, 11, 07400 Alcúdia, Illes Balears |
| Coordinates | 39.841901, 3.1313318 |
| Phone | +34 971 964 547 |
| Email | nomadurbanfood@gmail.com |
| Instagram | @nomadurbanfood |
| Opening hours | Mon–Wed, Fri–Sun: 4 pm – 12 am · Thursday: Closed |
| Price range | €30–40 per person |
| Taglines | "Eat, Travel, Repeat" · "Sabores del Mundo, Espíritu Nómada" |
| Neon sign | "Amor, Alegría y Cerveza Fría" |
| Cuisine | Asian-Latin fusion street food: gyozas, tacos, bao, woks, Black Angus burger, croquettes, prawns, mussels |

---

## 2. Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 15 (App Router) + TypeScript |
| Styling | Tailwind CSS v4 with custom design tokens |
| Animation (component) | Framer Motion |
| Animation (scroll) | GSAP + ScrollTrigger |
| Smooth scroll | Lenis (synced to GSAP ticker) |
| Fonts | `next/font/google` — Cormorant Garamond + DM Sans |
| Images | `next/image` |
| i18n | `next-intl` with `[locale]` App Router segment |
| Deployment | Vercel |
| Structured data | JSON-LD `LocalBusiness` in `<head>` |

---

## 3. Visual Design Tokens

### Colour Palette
```css
--nomad-black:    #0A0A0A   /* page base */
--nomad-void:     #111111   /* card / section surfaces */
--nomad-gold:     #C8922A   /* primary accent */
--nomad-gold-dim: #8B6218   /* secondary / muted gold */
--nomad-cream:    #F0EAD8   /* body text on dark */
--nomad-mist:     #9B9387   /* secondary text, labels */
--nomad-white:    #FAFAFA   /* display headings */
```

### Typography
| Role | Font | Weight | Notes |
|---|---|---|---|
| Display / Hero | Cormorant Garamond | 700–900 | Condensed, high contrast, editorial |
| Body / UI | DM Sans | 300–500 | Clean, neutral, all sizes |
| Pull-quote | Cormorant Garamond | 400 italic | Used for neon sign quote only |

### Motion Language
- **Lenis**: lerp 0.9, `RAF` synced to `gsap.ticker`
- **Entrance**: `y: 40 → 0`, `opacity: 0 → 1`, duration 0.8s, ease `power2.out`, staggered children at 0.12s
- **Parallax**: GSAP ScrollTrigger scrub; background layers at 0.3×, foreground at 0.6× scroll speed
- **Compass**: +15° rotation scrubbed over full page scroll
- **Nav hover**: gold underline slides in left→right, 0.25s
- **Image cards**: scale 1 → 1.04 on hover, 0.3s ease
- **Menu tabs**: Framer Motion `layoutId` animated underline + content crossfade
- **Reduced motion**: all animations collapse to instant opacity fade via `@media (prefers-reduced-motion: reduce)`

---

## 4. Project Structure

```
nomad-urban-food-website/
├── public/
│   ├── videos/
│   │   └── hero.mp4                    ← from nomad-urban-food-restaurante/Video/598edd27...mp4
│   ├── images/
│   │   ├── restaurant-front.png        ← terrace exterior
│   │   ├── interior-01.png             ← IMG_1110 (logo wall grid)
│   │   ├── interior-02.png             ← IMG_1121 (collage)
│   │   ├── food-tacos.png              ← IMG_1111
│   │   ├── food-drinks.png             ← IMG_1113 (mojitos)
│   │   ├── food-croquettes.png         ← IMG_1116
│   │   ├── food-wings.png              ← IMG_1118
│   │   ├── food-neon-bar.png           ← IMG_1120 (atmosphere)
│   │   ├── food-bao.png                ← IMG_1122
│   │   └── food-gambas.png             ← IMG_1166 (signature dish)
│   └── favicon.ico
├── src/
│   ├── app/
│   │   ├── [locale]/
│   │   │   ├── layout.tsx              ← locale provider, fonts, JSON-LD
│   │   │   └── page.tsx                ← assembles all sections
│   │   ├── layout.tsx                  ← root layout (html, body)
│   │   └── globals.css                 ← Tailwind base + custom tokens
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Nav.tsx
│   │   │   ├── StatusBar.tsx
│   │   │   └── Footer.tsx
│   │   ├── sections/
│   │   │   ├── Hero.tsx
│   │   │   ├── Concept.tsx
│   │   │   ├── SignatureDish.tsx
│   │   │   ├── Menu.tsx
│   │   │   ├── Gallery.tsx
│   │   │   ├── AtmosphereMoment.tsx
│   │   │   ├── Reviews.tsx
│   │   │   └── FindUs.tsx
│   │   └── ui/
│   │       ├── CompassLogo.tsx         ← SVG compass component
│   │       ├── GoldButton.tsx
│   │       ├── StarRating.tsx
│   │       └── LanguageSwitcher.tsx
│   ├── data/
│   │   ├── reviews.ts                  ← typed ReviewItem[], real data
│   │   └── menu.ts                     ← typed MenuItem[], real data
│   ├── lib/
│   │   ├── lenis.ts                    ← Lenis singleton + GSAP sync
│   │   ├── openStatus.ts               ← getOpenStatus() → { open, label }
│   │   └── structuredData.ts           ← LocalBusiness JSON-LD object
│   └── i18n/
│       ├── routing.ts                  ← next-intl locales config
│       └── messages/
│           ├── en.json
│           ├── es.json
│           ├── de.json
│           └── sv.json
├── middleware.ts                        ← next-intl locale middleware
├── next.config.ts
├── tailwind.config.ts
└── tsconfig.json
```

---

## 5. Section-by-Section Spec

### Section 0 — Sticky Navigation
- **Transparent** over hero; transitions to `bg-nomad-void border-b border-nomad-gold/20` after 80px scroll (GSAP ScrollTrigger or `window.scrollY` listener)
- **Left**: `<CompassLogo />` SVG (compass rose, gold, 32px) + wordmark "NOMAD" in Cormorant 500
- **Center** (desktop only): anchor links — Our Story · Menu · Gallery · Find Us — DM Sans 13px tracked uppercase
- **Right**: `<LanguageSwitcher />` (EN / ES / DE / SV pill) + phone number as `<a href="tel:+34971964547">`
- **Mobile**: hamburger icon → full-screen overlay; `<ul>` nav items stagger in with Framer Motion; language switcher at bottom
- Height: 64px desktop, 56px mobile

### Section 1 — Hero
- `<video>` tag: `src="/videos/hero.mp4"`, `autoPlay muted loop playsInline`, `poster="/images/restaurant-front.png"`
- Video fills 100vh with `object-fit: cover`; dark gradient overlay: `linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(10,10,10,0.85) 70%, #0A0A0A 100%)`
- Content centred vertically at ~45% viewport height:
  - Label: `PUERTO DE ALCUDIA · MALLORCA` — DM Sans 11px tracked gold
  - H1 line 1: `EAT. TRAVEL.` — Cormorant 900, ~120px desktop, white
  - H1 line 2: `REPEAT.` — same, gold
  - Subhead: `Global flavours. Nomadic spirit. One address.` — DM Sans 18px cream
  - CTA row: `[ Find Us ]` (gold border) + `[ View Menu ]` (ghost)
- Scroll chevron: `↓` animated bounce, gold, absolute bottom-8

### Section 2 — Status Bar
- `position: sticky; top: 64px` (below nav), height 40px, `bg-nomad-void border-b border-nomad-gold/10`
- Left: `◈ OPEN TODAY · 4 PM – 12 AM` (or `CLOSED TODAY — We're back tomorrow`) — DM Sans 12px tracked cream
- Right: small compass SVG rotating slowly on CSS `animation`
- `getOpenStatus()` in `lib/openStatus.ts` returns `{ isOpen: boolean, label: string }` based on `new Date()` day-of-week in Europe/Madrid timezone

### Section 3 — Concept / Story
- Two-column layout (desktop: 40/60 split; mobile: stacked)
- **Left**: `<Image src="/images/restaurant-front.png" />` in a tall portrait container (aspect 3/4). Inner image has CSS `transform: translateY(parallaxY)` driven by GSAP ScrollTrigger scrub
- **Right**:
  - `01` gold small label
  - Eyebrow: `OUR STORY` tracked DM Sans
  - H2: `A kitchen with no borders.` Cormorant 72px
  - Body paragraphs (3): nomadic concept copy, global flavours, Alcudia discovery moment
  - Pull-quote block: thin 2px gold left-border, italic Cormorant 28px: *"Amor, Alegría y Cerveza Fría"*
  - Compass motif: radial gold glow, 400px, 8% opacity, absolute positioned behind text

### Section 4 — Signature Dish
- Full-bleed dark section (`bg-nomad-void`)
- Desktop: `restaurant-front.png` replaced by `food-gambas.png` in a pinned left panel (GSAP `pin: true` while right panel scrolls past)
- Right panel content (scrolls):
  - Eyebrow: `SIGNATURE DISH`
  - Dish name: `GAMBAS CHILI GARLIC` Cormorant 96px white
  - Price: `18.50€` gold
  - Description: "Pan-seared whole prawns in our house chili-garlic sauce. Best with bread."
  - Arrow CTA: `Explore the full menu ↓`
- Mobile: stacked image (full width) + text below

### Section 5 — Menu
- `bg-nomad-black` section
- Header: `02 · THE MENU` + subhead `Sabores del Mundo`
- Tab bar (4 tabs): **Para Compartir** · **Platos Principales** · **Postres** · **Drinks**
  - Active tab: gold underline via Framer Motion `layoutId="menu-tab-indicator"`
  - Tab content: crossfade via `AnimatePresence`
- Each menu item: `<div>` row — name (DM Sans 500, cream) + description (DM Sans 300, mist, 13px) + price (gold, right-aligned)
- Items data from `data/menu.ts`:

**Para Compartir:**
- Nomad Croquets · 12€
- Gyozas de Cerdo y Verduras · 10.50€
- Gyozas de Verduras · 10.50€
- Taco Mexicano · 6€
- Bao (2 uds.) · 10.50€
- Alitas Asiáticas · 10€
- Gambas Chili Garlic · 18.50€
- Mejillones · 17€

**Platos Principales:**
- Hamburguesa Black Angus · 21€
- Wok Gambas · 18€
- Wok Ternera · 17€
- Wok Verduras · 16€

**Postres:**
- Tarta de Mascarpone y Choco Blanco · 6€
- Brownie de Nutela y Pistacho · 6€

**Drinks (Vinos):**
- San Millán Rioja · 12€ / 3.50€
- Viña Pomal Crianza Rioja · 18€ / 4€
- Austum Ribera · 25€ / 4.50€
- Sangria Mar i Sol (Tinto) · 18€ / 4.50€
- San Millán (Blanco) · 12€ / 3.50€
- La Charla Verdejo · 22€ / 4€
- Leiras Albariño · 30€
- Axartell · 26€
- Sangria Mar i Sol (Blanco) · 18€ / 4.50€
- Clamor Rosado · 15€ / 3.50€
- Codorniu Tradició Cava · 20€ / 4€
- Parxet Cava · 24€ / 4€

### Section 6 — Gallery (Horizontal Scroll)
- GSAP `ScrollTrigger` pinned section; horizontal `x` scrub driven by scroll
- Strip: ~3000px wide, 600px tall, images side by side
- Images in order: `interior-01.png`, `food-tacos.png`, `restaurant-front.png`, `food-wings.png`, `interior-02.png`, `food-bao.png`, `food-croquettes.png`, `food-drinks.png`
- Each image: variable width (portrait or landscape), `object-fit: cover`, slight rounded corners
- Caption label fades in per image (GSAP ScrollTrigger per-image trigger)
- Section header: `03 · GALLERY` appears above the strip before pin begins

### Section 7 — Atmosphere Moment
- Full-bleed `food-neon-bar.png` (the "Amor, Alegría y Cerveza Fría" neon sign photo)
- Image fills 100vh, parallax: `y` from `-10%` to `10%` on GSAP scrub
- Dark scrim: `rgba(0,0,0,0.55)` gradient
- Centred overlay: italic Cormorant 80px white: *"Amor, Alegría*
- Second line: *y Cerveza Fría"*
- No CTA — pure emotional moment

### Section 8 — Reviews
- `bg-nomad-void` section
- Header: `04 · WHAT PEOPLE SAY`
- Grid: 3 columns desktop, 1 mobile — 6 review cards
- Each card: `bg-nomad-black` border `border-nomad-gold/10`, padding 24px
  - Reviewer name: DM Sans 500 cream
  - Stars: 5 gold SVG stars
  - Date: mist, 12px
  - Review text: cream, 14px, 160-char truncation with "Read more" toggle
- Card entrance: GSAP stagger from bottom, triggered at 80% viewport
- Data source: `data/reviews.ts` — typed `ReviewItem[]`

### Section 9 — Find Us
- Two columns (desktop: 50/50; mobile: map first, info below)
- **Left** — Info:
  - `05 · FIND US`
  - Address block with compass icon
  - Hours table (day | hours format)
  - Phone: `[ ☎ +34 971 964 547 ]` gold border button (click-to-call)
  - Email: `[ ✉ nomadurbanfood@gmail.com ]` ghost button (mailto)
  - `[ Get Directions → ]` gold filled button → Google Maps link
- **Right** — Map:
  - Google Maps embed iframe, dark map style URL, centred on 39.841901, 3.1313318
  - Rounded corners, 100% height of container, min 400px

### Section 10 — Footer
- `bg-nomad-black` full-width
- Centred `<CompassLogo />` SVG at 80px, opacity 20%
- Tagline: *"Eat, Travel, Repeat · Puerto de Alcudia, Mallorca"* — DM Sans cream 14px
- Instagram link → `https://www.instagram.com/nomadurbanfood`
- Language switcher (repeated)
- `© 2026 Nomad Urban Food Restaurante. All rights reserved.`

---

## 6. Internationalisation

**Locales**: `en`, `es`, `de`, `sv` — default `en`

**Routing**: `/en/`, `/es/`, `/de/`, `/sv/` via next-intl middleware. Root `/` redirects to detected browser locale, falls back to `en`.

**What's translated**: All UI copy (nav labels, section headings, body text, CTA labels, hours labels, footer). Menu item names stay in Spanish. Neon-sign quote stays in Spanish.

**Message files**: `src/i18n/messages/{en,es,de,sv}.json`

---

## 7. Data Files

### `src/data/reviews.ts`
```ts
export interface ReviewItem {
  id: string
  name: string
  rating: 5
  date: string
  text: string
  locale?: string
}

export const reviews: ReviewItem[] = [
  {
    id: 'r1',
    name: 'Sebastian T. Relewicz',
    rating: 5,
    date: '2026-06-12',
    text: 'We walked past this place a few times before finally discovering it — tucked away in one of the lively side streets, and absolutely worth finding.',
  },
  {
    id: 'r2',
    name: 'Daniel Garrett',
    rating: 5,
    date: '2026-06-18',
    text: 'Tacos and Bao\'s were amazing, great new place to eat in Alcudia! Food: 5 | Service: 5 | Atmosphere: 5',
  },
  {
    id: 'r3',
    name: 'Gema Mora',
    rating: 5,
    date: '2026-06-12',
    text: 'Definitely a place worth returning to every time we visit Alcudia. From the moment we arrived, the whole experience was outstanding.',
  },
  {
    id: 'r4',
    name: 'Francesc Duran',
    rating: 5,
    date: '2026-06-12',
    text: 'Magnificent restaurant. High-quality, homemade food. Cozy atmosphere and excellent service.',
    locale: 'es',
  },
  {
    id: 'r5',
    name: 'Stevie Peerenboom',
    rating: 5,
    date: '2026-06-12',
    text: 'Small but mighty! Super friendly service, the food was really mega delicious! Just order everything — EVERYTHING!!',
    locale: 'nl',
  },
  {
    id: 'r6',
    name: 'Llaut San Francisco',
    rating: 5,
    date: '2026-06-05',
    text: 'Amazing food! If you want to try something different, this is the place! Food: 5 | Service: 5 | Atmosphere: 5',
  },
]
```

---

## 8. SEO & Structured Data

**`<head>` per locale**:
- `<title>`: e.g. `Nomad Urban Food — Global Flavours in Puerto de Alcudia`
- `<meta name="description">`: locale-specific, ~155 chars
- `<link rel="canonical">` per locale
- `<meta property="og:image">`: `restaurant-front.png`

**JSON-LD** (`lib/structuredData.ts`):
```json
{
  "@context": "https://schema.org",
  "@type": "Restaurant",
  "name": "Nomad Urban Food Restaurante",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Carrer dels Mariners, 11",
    "addressLocality": "Alcúdia",
    "postalCode": "07400",
    "addressRegion": "Illes Balears",
    "addressCountry": "ES"
  },
  "geo": { "@type": "GeoCoordinates", "latitude": 39.841901, "longitude": 3.1313318 },
  "telephone": "+34971964547",
  "email": "nomadurbanfood@gmail.com",
  "url": "https://nomadurbanfood.com",
  "servesCuisine": "Asian-Latin Fusion",
  "priceRange": "€€",
  "openingHours": ["Mo-We 16:00-24:00", "Fr-Su 16:00-24:00"]
}
```

---

## 9. Performance Targets
- LCP < 2.5s (video never blocks; poster image is LCP candidate)
- No layout shift from images (explicit dimensions or fill + sized containers)
- 60fps scroll animations (GSAP + Lenis on RAF)
- Bundle: no unused Framer Motion or GSAP features imported
- `prefers-reduced-motion`: all GSAP/Framer Motion animations disabled, opacity-only fallbacks

---

## 10. Asset Manifest (Source → Destination)

| Source file | Destination |
|---|---|
| `nomad-urban-food-restaurante/Video/598edd27810348c8907175ed6b3e2137.mp4` | `public/videos/hero.mp4` |
| `nomad-urban-food-restaurante/Restaurant-interior/restaurant-front.PNG` | `public/images/restaurant-front.png` |
| `nomad-urban-food-restaurante/Restaurant-interior/IMG_1110.PNG` | `public/images/interior-01.png` |
| `nomad-urban-food-restaurante/Restaurant-interior/IMG_1121.PNG` | `public/images/interior-02.png` |
| `nomad-urban-food-restaurante/Food-photos/IMG_1111.PNG` | `public/images/food-tacos.png` |
| `nomad-urban-food-restaurante/Food-photos/IMG_1113.PNG` | `public/images/food-drinks.png` |
| `nomad-urban-food-restaurante/Food-photos/IMG_1116.PNG` | `public/images/food-croquettes.png` |
| `nomad-urban-food-restaurante/Food-photos/IMG_1118.PNG` | `public/images/food-wings.png` |
| `nomad-urban-food-restaurante/Food-photos/IMG_1120.PNG` | `public/images/food-neon-bar.png` |
| `nomad-urban-food-restaurante/Food-photos/IMG_1122.PNG` | `public/images/food-bao.png` |
| `nomad-urban-food-restaurante/Food-photos/IMG_1166.PNG` | `public/images/food-gambas.png` |
| `nomad-urban-food-restaurante/Menu/IMG_1105.PNG` | `public/images/menu-food.png` |
| `nomad-urban-food-restaurante/Menu/IMG_1106.PNG` | `public/images/menu-drinks.png` |
