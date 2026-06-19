# NOMAD URBAN FOOD Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a premium single-page scroll-driven marketing website for Nomad Urban Food Restaurante in Puerto de Alcudia, Mallorca — cinematic dark art direction, GSAP+Lenis scroll animations, Framer Motion UI transitions, and full EN/ES/DE/SV i18n.

**Architecture:** Next.js 15 App Router with `[locale]` segment routing via next-intl v4. All animation is client-side only (GSAP + Lenis in `useEffect`, Framer Motion for component transitions). Data is static TypeScript files — no backend required. Deployed to Vercel.

**Tech Stack:** Next.js 15 · TypeScript · Tailwind CSS v4 · Framer Motion · GSAP + ScrollTrigger · Lenis · next-intl v4 · next/font · next/image

## Global Constraints

- Working directory: `C:\Users\Rahim\Desktop\Ai Claude\nomad-urban-food-website\`
- Source assets: `C:\Users\Rahim\Desktop\Ai Claude\nomad-urban-food-restaurante\`
- All `next/image` must have explicit `width`/`height` or `fill` + `sizes`
- All GSAP effects wrapped in `gsap.context()` and cleaned up with `ctx.revert()`
- All Lenis/GSAP animation in `useEffect` with `'use client'` directive
- `prefers-reduced-motion`: skip all GSAP/Framer motion, use instant opacity
- Menu item names stay in Spanish across all locales
- Phone: `+34 971 964 547` · Email: `nomadurbanfood@gmail.com`
- Hours: Mon–Wed, Fri–Sun 4 pm–12 am · Thursday Closed
- Coordinates: `39.841901, 3.1313318`
- No invented content — all copy from real assets and reviews

---

## File Map

```
nomad-urban-food-website/
├── public/
│   ├── videos/hero.mp4
│   └── images/
│       ├── restaurant-front.png  (terrace exterior)
│       ├── interior-01.png       (logo wall grid collage)
│       ├── interior-02.png       (interior collage)
│       ├── food-tacos.png        (tacos on plate)
│       ├── food-drinks.png       (mojitos)
│       ├── food-croquettes.png   (croquettes on blue plate)
│       ├── food-wings.png        (asian wings in bowl)
│       ├── food-neon-bar.png     (neon sign atmosphere)
│       ├── food-bao.png          (bao in bamboo steamer)
│       └── food-gambas.png       (gambas chili garlic — signature dish)
├── src/
│   ├── app/
│   │   ├── layout.tsx            (root html/body shell)
│   │   ├── globals.css           (Tailwind v4 @theme tokens + base)
│   │   └── [locale]/
│   │       ├── layout.tsx        (NextIntlClientProvider + fonts + JSON-LD)
│   │       └── page.tsx          (assembles all sections)
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Nav.tsx
│   │   │   ├── StatusBar.tsx
│   │   │   └── Footer.tsx
│   │   ├── sections/
│   │   │   ├── Hero.tsx
│   │   │   ├── Concept.tsx
│   │   │   ├── SignatureDish.tsx
│   │   │   ├── MenuSection.tsx
│   │   │   ├── Gallery.tsx
│   │   │   ├── AtmosphereMoment.tsx
│   │   │   ├── Reviews.tsx
│   │   │   └── FindUs.tsx
│   │   ├── providers/
│   │   │   └── LenisProvider.tsx
│   │   └── ui/
│   │       ├── CompassLogo.tsx
│   │       ├── GoldButton.tsx
│   │       ├── StarRating.tsx
│   │       └── LanguageSwitcher.tsx
│   ├── data/
│   │   ├── reviews.ts
│   │   └── menu.ts
│   ├── lib/
│   │   ├── openStatus.ts
│   │   └── structuredData.ts
│   ├── hooks/
│   │   └── useReducedMotion.ts
│   └── i18n/
│       ├── routing.ts
│       ├── request.ts
│       └── messages/
│           ├── en.json
│           ├── es.json
│           ├── de.json
│           └── sv.json
├── middleware.ts
├── next.config.ts
└── vitest.config.ts
```

---

## Task 1: Scaffold + Dependencies + Asset Copy

**Files:**
- Create: `nomad-urban-food-website/` (Next.js scaffold)
- Create: `public/images/*` (copied from asset folder)
- Create: `public/videos/hero.mp4`
- Modify: `next.config.ts`

**Interfaces:**
- Produces: working `npm run dev` that serves `/`, Next.js 15 App Router, TypeScript strict

- [ ] **Step 1: Scaffold Next.js project**

Run from `C:\Users\Rahim\Desktop\Ai Claude` (parent of existing folder):

```powershell
cd "C:\Users\Rahim\Desktop\Ai Claude"
npx create-next-app@latest nomad-urban-food-website --typescript --tailwind --app --src-dir --import-alias "@/*" --no-git --yes --skip-install
```

If the command fails because the directory exists, run instead:
```powershell
cd "C:\Users\Rahim\Desktop\Ai Claude\nomad-urban-food-website"
npx create-next-app@latest . --typescript --tailwind --app --src-dir --import-alias "@/*" --no-git --yes --skip-install
```

- [ ] **Step 2: Install all dependencies**

```powershell
cd "C:\Users\Rahim\Desktop\Ai Claude\nomad-urban-food-website"
npm install gsap framer-motion lenis next-intl
npm install -D vitest @vitejs/plugin-react @testing-library/react @testing-library/dom jsdom
```

- [ ] **Step 3: Copy assets from source folder**

```powershell
$src = "C:\Users\Rahim\Desktop\Ai Claude\nomad-urban-food-restaurante"
$dest = "C:\Users\Rahim\Desktop\Ai Claude\nomad-urban-food-website\public"

New-Item -ItemType Directory -Force "$dest\images"
New-Item -ItemType Directory -Force "$dest\videos"

Copy-Item "$src\Restaurant-interior\restaurant-front.PNG"   "$dest\images\restaurant-front.png"
Copy-Item "$src\Restaurant-interior\IMG_1110.PNG"           "$dest\images\interior-01.png"
Copy-Item "$src\Restaurant-interior\IMG_1121.PNG"           "$dest\images\interior-02.png"
Copy-Item "$src\Food-photos\IMG_1111.PNG"                   "$dest\images\food-tacos.png"
Copy-Item "$src\Food-photos\IMG_1113.PNG"                   "$dest\images\food-drinks.png"
Copy-Item "$src\Food-photos\IMG_1116.PNG"                   "$dest\images\food-croquettes.png"
Copy-Item "$src\Food-photos\IMG_1118.PNG"                   "$dest\images\food-wings.png"
Copy-Item "$src\Food-photos\IMG_1120.PNG"                   "$dest\images\food-neon-bar.png"
Copy-Item "$src\Food-photos\IMG_1122.PNG"                   "$dest\images\food-bao.png"
Copy-Item "$src\Food-photos\IMG_1166.PNG"                   "$dest\images\food-gambas.png"
Copy-Item "$src\Video\598edd27810348c8907175ed6b3e2137.mp4" "$dest\videos\hero.mp4"
```

- [ ] **Step 4: Write `next.config.ts`**

```ts
import type { NextConfig } from 'next'
import createNextIntlPlugin from 'next-intl/plugin'

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts')

const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
  },
}

export default withNextIntl(nextConfig)
```

- [ ] **Step 5: Write `vitest.config.ts`**

```ts
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
  },
  resolve: {
    alias: { '@': path.resolve(__dirname, './src') },
  },
})
```

- [ ] **Step 6: Verify scaffold works**

```powershell
npm run dev
```

Expected: Next.js dev server starts on http://localhost:3000, no compile errors.

- [ ] **Step 7: Commit**

```powershell
git init
git add -A
git commit -m "chore: scaffold Next.js 15 project with dependencies and assets"
```

---

## Task 2: Design Tokens + Base Styles

**Files:**
- Modify: `src/app/globals.css`

**Interfaces:**
- Produces: Tailwind v4 utility classes `bg-nomad-black`, `text-nomad-gold`, `font-display`, `font-body`, etc.

- [ ] **Step 1: Replace `globals.css`**

```css
/* src/app/globals.css */
@import "tailwindcss";

@theme {
  /* Colours */
  --color-nomad-black:    #0A0A0A;
  --color-nomad-void:     #111111;
  --color-nomad-gold:     #C8922A;
  --color-nomad-gold-dim: #8B6218;
  --color-nomad-cream:    #F0EAD8;
  --color-nomad-mist:     #9B9387;
  --color-nomad-white:    #FAFAFA;

  /* Typography */
  --font-display: 'Cormorant Garamond', Georgia, serif;
  --font-body:    'DM Sans', system-ui, sans-serif;

  /* Spacing extras */
  --spacing-section: 7rem;
}

*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  background-color: #0A0A0A;
  color: #F0EAD8;
  font-family: var(--font-body);
  -webkit-font-smoothing: antialiased;
  scroll-behavior: auto; /* Lenis handles smooth scroll */
}

::selection {
  background: #C8922A33;
  color: #F0EAD8;
}

/* Reduced-motion: disable all transitions/animations globally */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

- [ ] **Step 2: Verify Tailwind classes compile**

```powershell
npm run build
```

Expected: build completes, no Tailwind errors. If using `npm run dev`, open browser and confirm the page background is dark (`#0A0A0A`).

- [ ] **Step 3: Commit**

```powershell
git add src/app/globals.css
git commit -m "feat: add design tokens and base styles (Tailwind v4 @theme)"
```

---

## Task 3: i18n Setup

**Files:**
- Create: `src/i18n/routing.ts`
- Create: `src/i18n/request.ts`
- Create: `src/i18n/messages/en.json`
- Create: `src/i18n/messages/es.json`
- Create: `src/i18n/messages/de.json`
- Create: `src/i18n/messages/sv.json`
- Create: `middleware.ts`

**Interfaces:**
- Produces: `useTranslations('nav')`, `useTranslations('hero')`, etc. available in any Server or Client component inside `[locale]`

- [ ] **Step 1: Write `src/i18n/routing.ts`**

```ts
import { defineRouting } from 'next-intl/routing'

export const routing = defineRouting({
  locales: ['en', 'es', 'de', 'sv'] as const,
  defaultLocale: 'en',
})

export type Locale = (typeof routing.locales)[number]
```

- [ ] **Step 2: Write `src/i18n/request.ts`**

```ts
import { getRequestConfig } from 'next-intl/server'
import { routing } from './routing'

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale
  if (!locale || !(routing.locales as readonly string[]).includes(locale)) {
    locale = routing.defaultLocale
  }
  return {
    locale,
    messages: (await import(`./messages/${locale}.json`)).default,
  }
})
```

- [ ] **Step 3: Write `middleware.ts`**

```ts
import createMiddleware from 'next-intl/middleware'
import { routing } from './src/i18n/routing'

export default createMiddleware(routing)

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
}
```

- [ ] **Step 4: Write `src/i18n/messages/en.json`**

```json
{
  "nav": {
    "story": "Our Story",
    "menu": "Menu",
    "gallery": "Gallery",
    "findUs": "Find Us"
  },
  "hero": {
    "location": "Puerto de Alcudia · Mallorca",
    "line1": "Eat. Travel.",
    "line2": "Repeat.",
    "sub": "Global flavours. Nomadic spirit. One address.",
    "ctaFind": "Find Us",
    "ctaMenu": "View Menu"
  },
  "status": {
    "open": "Open now · 4 PM – 12 AM",
    "opensToday": "Opens today at 4 PM",
    "closed": "Closed today — Back tomorrow"
  },
  "concept": {
    "label": "Our Story",
    "number": "01",
    "heading": "A kitchen with no borders.",
    "p1": "NOMAD started with a simple obsession: the world's best flavours don't belong to one place. Gyozas from Japan, tacos from Mexico, bao from Taiwan — we bring them together under one roof in the heart of Alcudia.",
    "p2": "Everything is made with care, sourced with intention, and plated with pride. We believe great food is the ultimate passport — it takes you somewhere without you leaving your chair.",
    "p3": "Tucked away on Carrer dels Mariners, we're the restaurant that rewards those who wander off the main drag. Come for dinner. Stay for the Sangria.",
    "quote": "Amor, Alegría y Cerveza Fría"
  },
  "signature": {
    "eyebrow": "Signature Dish",
    "name": "Gambas Chili Garlic",
    "price": "18.50€",
    "desc": "Whole prawns pan-seared in our house chili-garlic sauce — bold, smoky, impossibly good. Best with the house bread.",
    "cta": "Explore the full menu"
  },
  "menu": {
    "number": "02",
    "heading": "The Menu",
    "sub": "Sabores del Mundo",
    "tabs": {
      "starters": "Para Compartir",
      "mains": "Platos Principales",
      "desserts": "Postres",
      "drinks": "Drinks"
    },
    "note": "Menu subject to seasonal change. Allergen info available on request."
  },
  "gallery": {
    "number": "03",
    "heading": "The Experience"
  },
  "reviews": {
    "number": "04",
    "heading": "What People Say"
  },
  "findUs": {
    "number": "05",
    "heading": "Find Us",
    "address": "Carrer dels Mariners, 11\n07400 Alcúdia, Illes Balears",
    "hoursHeading": "Opening Hours",
    "monWed": "Mon – Wed",
    "friSun": "Fri – Sun",
    "thu": "Thursday",
    "thuValue": "Closed",
    "hours": "4 PM – 12 AM",
    "callBtn": "Call Us",
    "emailBtn": "Email",
    "directionsBtn": "Get Directions"
  },
  "footer": {
    "tagline": "Eat, Travel, Repeat · Puerto de Alcudia, Mallorca",
    "instagram": "Instagram",
    "copy": "© 2026 Nomad Urban Food Restaurante. All rights reserved."
  }
}
```

- [ ] **Step 5: Write `src/i18n/messages/es.json`**

```json
{
  "nav": {
    "story": "Nuestra Historia",
    "menu": "Menú",
    "gallery": "Galería",
    "findUs": "Encuéntranos"
  },
  "hero": {
    "location": "Puerto de Alcudia · Mallorca",
    "line1": "Come. Viaja.",
    "line2": "Repite.",
    "sub": "Sabores del mundo. Espíritu nómada. Una dirección.",
    "ctaFind": "Encuéntranos",
    "ctaMenu": "Ver Menú"
  },
  "status": {
    "open": "Abierto ahora · 16:00 – 00:00",
    "opensToday": "Abrimos hoy a las 16:00",
    "closed": "Cerrado hoy — Volvemos mañana"
  },
  "concept": {
    "label": "Nuestra Historia",
    "number": "01",
    "heading": "Una cocina sin fronteras.",
    "p1": "NOMAD nació con una obsesión simple: los mejores sabores del mundo no pertenecen a un solo lugar. Gyozas de Japón, tacos de México, bao de Taiwán — los reunimos bajo un mismo techo en el corazón de Alcudia.",
    "p2": "Todo está hecho con cuidado, con ingredientes elegidos con criterio y emplatado con orgullo. Creemos que la buena comida es el mejor pasaporte — te lleva a otro lugar sin salir de tu silla.",
    "p3": "Escondidos en el Carrer dels Mariners, somos el restaurante que premia a quienes se alejan de la calle principal. Ven a cenar. Quédate para la sangría.",
    "quote": "Amor, Alegría y Cerveza Fría"
  },
  "signature": {
    "eyebrow": "Plato Estrella",
    "name": "Gambas Chili Garlic",
    "price": "18,50€",
    "desc": "Gambas enteras salteadas en nuestra salsa de chili y ajo — potente, ahumada, irresistible. Mejor con pan de la casa.",
    "cta": "Ver el menú completo"
  },
  "menu": {
    "number": "02",
    "heading": "El Menú",
    "sub": "Sabores del Mundo",
    "tabs": {
      "starters": "Para Compartir",
      "mains": "Platos Principales",
      "desserts": "Postres",
      "drinks": "Bebidas"
    },
    "note": "Menú sujeto a cambios de temporada. Información sobre alérgenos disponible a petición."
  },
  "gallery": {
    "number": "03",
    "heading": "La Experiencia"
  },
  "reviews": {
    "number": "04",
    "heading": "Lo Que Dicen"
  },
  "findUs": {
    "number": "05",
    "heading": "Encuéntranos",
    "address": "Carrer dels Mariners, 11\n07400 Alcúdia, Illes Balears",
    "hoursHeading": "Horario",
    "monWed": "Lun – Mié",
    "friSun": "Vie – Dom",
    "thu": "Jueves",
    "thuValue": "Cerrado",
    "hours": "16:00 – 00:00",
    "callBtn": "Llamar",
    "emailBtn": "Email",
    "directionsBtn": "Cómo Llegar"
  },
  "footer": {
    "tagline": "Come, Viaja, Repite · Puerto de Alcudia, Mallorca",
    "instagram": "Instagram",
    "copy": "© 2026 Nomad Urban Food Restaurante. Todos los derechos reservados."
  }
}
```

- [ ] **Step 6: Write `src/i18n/messages/de.json`**

```json
{
  "nav": {
    "story": "Unsere Geschichte",
    "menu": "Speisekarte",
    "gallery": "Galerie",
    "findUs": "Finde uns"
  },
  "hero": {
    "location": "Puerto de Alcudia · Mallorca",
    "line1": "Essen. Reisen.",
    "line2": "Wiederholen.",
    "sub": "Globale Aromen. Nomadischer Geist. Eine Adresse.",
    "ctaFind": "Finde uns",
    "ctaMenu": "Speisekarte ansehen"
  },
  "status": {
    "open": "Jetzt geöffnet · 16:00 – 00:00",
    "opensToday": "Heute ab 16:00 Uhr geöffnet",
    "closed": "Heute geschlossen — Morgen wieder da"
  },
  "concept": {
    "label": "Unsere Geschichte",
    "number": "01",
    "heading": "Eine Küche ohne Grenzen.",
    "p1": "NOMAD entstand aus einer einfachen Leidenschaft: Die besten Aromen der Welt gehören keinem einzigen Ort. Gyozas aus Japan, Tacos aus Mexiko, Bao aus Taiwan — wir bringen sie unter einem Dach im Herzen von Alcudia zusammen.",
    "p2": "Alles wird mit Sorgfalt zubereitet, mit Bedacht eingekauft und mit Stolz angerichtet. Wir glauben, dass gutes Essen der beste Reisepass ist — er bringt dich irgendwo hin, ohne dass du deinen Stuhl verlässt.",
    "p3": "Versteckt im Carrer dels Mariners belohnen wir alle, die die Hauptstraße verlassen. Komm zum Abendessen. Bleib für die Sangria.",
    "quote": "Amor, Alegría y Cerveza Fría"
  },
  "signature": {
    "eyebrow": "Signature-Gericht",
    "name": "Gambas Chili Garlic",
    "price": "18,50€",
    "desc": "Ganze Garnelen in unserer hausgemachten Chili-Knoblauch-Sauce — kräftig, rauchig, unwiderstehlich. Am besten mit Hausbrot.",
    "cta": "Zur vollständigen Speisekarte"
  },
  "menu": {
    "number": "02",
    "heading": "Die Speisekarte",
    "sub": "Sabores del Mundo",
    "tabs": {
      "starters": "Para Compartir",
      "mains": "Platos Principales",
      "desserts": "Postres",
      "drinks": "Getränke"
    },
    "note": "Speisekarte saisonalen Änderungen vorbehalten. Allergene-Informationen auf Anfrage."
  },
  "gallery": {
    "number": "03",
    "heading": "Das Erlebnis"
  },
  "reviews": {
    "number": "04",
    "heading": "Was Gäste Sagen"
  },
  "findUs": {
    "number": "05",
    "heading": "Finde uns",
    "address": "Carrer dels Mariners, 11\n07400 Alcúdia, Illes Balears",
    "hoursHeading": "Öffnungszeiten",
    "monWed": "Mo – Mi",
    "friSun": "Fr – So",
    "thu": "Donnerstag",
    "thuValue": "Geschlossen",
    "hours": "16:00 – 00:00",
    "callBtn": "Anrufen",
    "emailBtn": "E-Mail",
    "directionsBtn": "Route planen"
  },
  "footer": {
    "tagline": "Essen. Reisen. Wiederholen. · Puerto de Alcudia, Mallorca",
    "instagram": "Instagram",
    "copy": "© 2026 Nomad Urban Food Restaurante. Alle Rechte vorbehalten."
  }
}
```

- [ ] **Step 7: Write `src/i18n/messages/sv.json`**

```json
{
  "nav": {
    "story": "Vår Historia",
    "menu": "Meny",
    "gallery": "Galleri",
    "findUs": "Hitta oss"
  },
  "hero": {
    "location": "Puerto de Alcudia · Mallorca",
    "line1": "Ät. Res.",
    "line2": "Upprepa.",
    "sub": "Globala smaker. Nomadisk anda. En adress.",
    "ctaFind": "Hitta oss",
    "ctaMenu": "Se meny"
  },
  "status": {
    "open": "Öppet nu · 16:00 – 00:00",
    "opensToday": "Öppnar idag kl 16:00",
    "closed": "Stängt idag — Vi är tillbaka imorgon"
  },
  "concept": {
    "label": "Vår Historia",
    "number": "01",
    "heading": "Ett kök utan gränser.",
    "p1": "NOMAD skapades av en enkel besatthet: världens bästa smaker tillhör ingen enskild plats. Gyozas från Japan, tacos från Mexiko, bao från Taiwan — vi samlar dem under ett tak i hjärtat av Alcudia.",
    "p2": "Allt lagas med omsorg, väljs med eftertanke och anrättas med stolthet. Vi tror att god mat är det bästa passet — det tar dig någonstans utan att du lämnar din stol.",
    "p3": "Gömt på Carrer dels Mariners belönar vi dem som vandrar bort från huvudgatan. Kom och ät middag. Stanna för Sangrian.",
    "quote": "Amor, Alegría y Cerveza Fría"
  },
  "signature": {
    "eyebrow": "Signaturrätт",
    "name": "Gambas Chili Garlic",
    "price": "18,50€",
    "desc": "Hela räkor stekta i vår husets chili-vitlökssås — kraftfull, rökig, oemotståndlig. Bäst med husets bröd.",
    "cta": "Se hela menyn"
  },
  "menu": {
    "number": "02",
    "heading": "Menyn",
    "sub": "Sabores del Mundo",
    "tabs": {
      "starters": "Para Compartir",
      "mains": "Platos Principales",
      "desserts": "Postres",
      "drinks": "Drycker"
    },
    "note": "Menyn kan ändras beroende på säsong. Allergiinformation finns på begäran."
  },
  "gallery": {
    "number": "03",
    "heading": "Upplevelsen"
  },
  "reviews": {
    "number": "04",
    "heading": "Vad Folk Säger"
  },
  "findUs": {
    "number": "05",
    "heading": "Hitta oss",
    "address": "Carrer dels Mariners, 11\n07400 Alcúdia, Illes Balears",
    "hoursHeading": "Öppettider",
    "monWed": "Mån – Ons",
    "friSun": "Fre – Sön",
    "thu": "Torsdag",
    "thuValue": "Stängt",
    "hours": "16:00 – 00:00",
    "callBtn": "Ring oss",
    "emailBtn": "E-post",
    "directionsBtn": "Vägbeskrivning"
  },
  "footer": {
    "tagline": "Ät. Res. Upprepa. · Puerto de Alcudia, Mallorca",
    "instagram": "Instagram",
    "copy": "© 2026 Nomad Urban Food Restaurante. Alla rättigheter förbehållna."
  }
}
```

- [ ] **Step 8: Verify type-check**

```powershell
npx tsc --noEmit
```

Expected: No errors.

- [ ] **Step 9: Commit**

```powershell
git add -A
git commit -m "feat: add next-intl i18n routing, middleware and 4-locale message files"
```

---

## Task 4: Data Files + Utility Libraries + Unit Tests

**Files:**
- Create: `src/data/reviews.ts`
- Create: `src/data/menu.ts`
- Create: `src/lib/openStatus.ts`
- Create: `src/lib/structuredData.ts`
- Create: `src/hooks/useReducedMotion.ts`
- Create: `src/lib/openStatus.test.ts`

**Interfaces:**
- Produces: `reviews: ReviewItem[]`, `menuCategories: MenuCategory[]`, `getOpenStatus(): OpenStatus`, `localBusinessJsonLd: object`, `useReducedMotion(): boolean`

- [ ] **Step 1: Write `src/data/reviews.ts`**

```ts
export interface ReviewItem {
  id: string
  name: string
  rating: 5
  date: string
  text: string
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
    text: "Tacos and Bao's were amazing, great new place to eat in Alcudia! Food: 5 | Service: 5 | Atmosphere: 5",
  },
  {
    id: 'r3',
    name: 'Gema Mora',
    rating: 5,
    date: '2026-06-12',
    text: 'Definitely a place worth returning to every time we visit Alcudia. From the moment we arrived, the whole experience was outstanding. The quality and atmosphere are second to none.',
  },
  {
    id: 'r4',
    name: 'Francesc Duran',
    rating: 5,
    date: '2026-06-12',
    text: 'Magnificent restaurant. High-quality, homemade food. Cozy atmosphere and excellent service.',
  },
  {
    id: 'r5',
    name: 'Stevie Peerenboom',
    rating: 5,
    date: '2026-06-12',
    text: 'Small but mighty! Super friendly service, the food was really mega delicious! Just order everything — EVERYTHING!! Alcudia has a hidden gem.',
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

- [ ] **Step 2: Write `src/data/menu.ts`**

```ts
export interface MenuItem {
  name: string
  description: string
  price: string
}

export interface DrinkItem {
  name: string
  bottle?: string
  glass?: string
}

export interface MenuCategory {
  key: 'starters' | 'mains' | 'desserts' | 'drinks'
  items: MenuItem[] | DrinkItem[]
}

export const menuStarters: MenuItem[] = [
  { name: 'Nomad Croquets', description: 'Croquetas cremosas estilo NOMAD', price: '12€' },
  { name: 'Gyozas de Cerdo y Verduras', description: 'Con salsa teriyaki y de setas', price: '10.50€' },
  { name: 'Gyozas de Verduras', description: 'Con salsa de berenjena asada y miso', price: '10.50€' },
  { name: 'Taco Mexicano', description: 'Carne ibérica marinada, salsa picante, crema de aguacate y cebolla encurtida', price: '6€' },
  { name: 'Bao (2 uds.)', description: 'Costillas de cerdo con col lombarda en escabeche', price: '10.50€' },
  { name: 'Alitas Asiáticas', description: 'Alas de pollo con salsa picante asiática', price: '10€' },
  { name: 'Gambas Chili Garlic', description: 'Gambas salteadas en salsa de chili y ajo de la casa', price: '18.50€' },
  { name: 'Mejillones', description: 'Leche de coco, al amarillo y cilantro fresco', price: '17€' },
]

export const menuMains: MenuItem[] = [
  { name: 'Hamburguesa Black Angus', description: 'Black Angus y queso de cabra blanco con papitas fritas', price: '21€' },
  { name: 'Wok Gambas', description: 'Verduras y langostinos con salsa especial', price: '18€' },
  { name: 'Wok Ternera', description: 'Ternera, verduras y salsa especial de la casa', price: '17€' },
  { name: 'Wok Verduras', description: 'Verduras de temporada con salsa especial', price: '16€' },
]

export const menuDesserts: MenuItem[] = [
  { name: 'Tarta de Mascarpone y Choco Blanco', description: 'Con almendras', price: '6€' },
  { name: 'Brownie de Nutella y Pistacho', description: 'Casero, templado', price: '6€' },
]

export const menuDrinks: DrinkItem[] = [
  { name: 'San Millán Rioja', bottle: '12€', glass: '3.50€' },
  { name: 'Viña Pomal Crianza Rioja', bottle: '18€', glass: '4€' },
  { name: 'Austum Ribera', bottle: '25€', glass: '4.50€' },
  { name: 'Sangria Mar i Sol (Tinto)', bottle: '18€', glass: '4.50€' },
  { name: 'San Millán (Blanco)', bottle: '12€', glass: '3.50€' },
  { name: 'La Charla Verdejo', bottle: '22€', glass: '4€' },
  { name: 'Leiras Albariño', bottle: '30€' },
  { name: 'Axartell', bottle: '26€' },
  { name: 'Sangria Mar i Sol (Blanco)', bottle: '18€', glass: '4.50€' },
  { name: 'Clamor Rosado', bottle: '15€', glass: '3.50€' },
  { name: 'Codorniu Tradició Cava', bottle: '20€', glass: '4€' },
  { name: 'Parxet Cava', bottle: '24€', glass: '4€' },
]
```

- [ ] **Step 3: Write failing test for `openStatus`**

Create `src/lib/openStatus.test.ts`:

```ts
import { describe, it, expect, vi } from 'vitest'
import { getOpenStatus } from './openStatus'

describe('getOpenStatus', () => {
  it('returns closed on Thursday in Madrid time', () => {
    // Thursday 2026-06-18 20:00 UTC (22:00 Madrid CEST)
    vi.setSystemTime(new Date('2026-06-18T20:00:00Z'))
    const result = getOpenStatus()
    expect(result.isOpen).toBe(false)
    expect(result.label).toContain('Closed')
  })

  it('returns open on Friday evening in Madrid time', () => {
    // Friday 2026-06-19 18:00 UTC (20:00 Madrid CEST) — within 16:00–00:00
    vi.setSystemTime(new Date('2026-06-19T18:00:00Z'))
    const result = getOpenStatus()
    expect(result.isOpen).toBe(true)
    expect(result.label).toMatch(/open/i)
  })

  it('returns not-yet-open before 16:00 on a Monday', () => {
    // Monday 2026-06-22 10:00 UTC (12:00 Madrid CEST) — before 16:00
    vi.setSystemTime(new Date('2026-06-22T10:00:00Z'))
    const result = getOpenStatus()
    expect(result.isOpen).toBe(false)
    expect(result.label).toMatch(/opens today/i)
  })
})
```

Run test — expect FAIL (function not defined yet):

```powershell
npx vitest run src/lib/openStatus.test.ts
```

- [ ] **Step 4: Implement `src/lib/openStatus.ts`**

```ts
export interface OpenStatus {
  isOpen: boolean
  label: string
}

export function getOpenStatus(): OpenStatus {
  const now = new Date()

  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Madrid',
    weekday: 'long',
    hour: 'numeric',
    hour12: false,
  }).formatToParts(now)

  const day = parts.find((p) => p.type === 'weekday')?.value ?? ''
  const hour = parseInt(parts.find((p) => p.type === 'hour')?.value ?? '0', 10)

  if (day === 'Thursday') {
    return { isOpen: false, label: 'Closed today — Back tomorrow' }
  }

  const isOpen = hour >= 16 && hour < 24
  return {
    isOpen,
    label: isOpen ? 'Open now · 4 PM – 12 AM' : 'Opens today at 4 PM',
  }
}
```

- [ ] **Step 5: Run tests — expect PASS**

```powershell
npx vitest run src/lib/openStatus.test.ts
```

Expected: 3 passing tests.

- [ ] **Step 6: Write `src/lib/structuredData.ts`**

```ts
export const localBusinessJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  name: 'Nomad Urban Food Restaurante',
  description: 'Asian-Latin fusion street food restaurant in Puerto de Alcudia, Mallorca. Gyozas, tacos, bao, woks, and signature cocktails.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Carrer dels Mariners, 11',
    addressLocality: 'Alcúdia',
    postalCode: '07400',
    addressRegion: 'Illes Balears',
    addressCountry: 'ES',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 39.841901,
    longitude: 3.1313318,
  },
  telephone: '+34971964547',
  email: 'nomadurbanfood@gmail.com',
  sameAs: ['https://www.instagram.com/nomadurbanfood'],
  servesCuisine: ['Asian', 'Latin American', 'Fusion'],
  priceRange: '€€',
  openingHours: ['Mo-We 16:00-24:00', 'Fr-Su 16:00-24:00'],
  hasMenu: 'https://www.instagram.com/nomadurbanfood',
}
```

- [ ] **Step 7: Write `src/hooks/useReducedMotion.ts`**

```ts
'use client'
import { useEffect, useState } from 'react'

export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(mq.matches)
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  return reduced
}
```

- [ ] **Step 8: Commit**

```powershell
git add -A
git commit -m "feat: add data files, openStatus utility with tests, structuredData, useReducedMotion"
```

---

## Task 5: UI Primitives + Lenis Provider

**Files:**
- Create: `src/components/ui/CompassLogo.tsx`
- Create: `src/components/ui/GoldButton.tsx`
- Create: `src/components/ui/StarRating.tsx`
- Create: `src/components/ui/LanguageSwitcher.tsx`
- Create: `src/components/providers/LenisProvider.tsx`

**Interfaces:**
- `CompassLogo`: `size?: number, className?: string`
- `GoldButton`: `href?: string, onClick?: () => void, variant?: 'filled' | 'outline' | 'ghost', children: ReactNode`
- `StarRating`: `rating: number` (renders 5 gold stars)
- `LanguageSwitcher`: `currentLocale: string`
- `LenisProvider`: `children: ReactNode` — wraps app, initialises Lenis + GSAP

- [ ] **Step 1: Write `src/components/ui/CompassLogo.tsx`**

```tsx
interface CompassLogoProps {
  size?: number
  className?: string
}

export function CompassLogo({ size = 36, className = '' }: CompassLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Outer ring */}
      <circle cx="20" cy="20" r="18" stroke="currentColor" strokeWidth="0.6" opacity="0.5" />
      {/* Inner ring */}
      <circle cx="20" cy="20" r="12" stroke="currentColor" strokeWidth="0.4" opacity="0.3" />
      {/* North point (tall) */}
      <path d="M20 2L22 17.5H18L20 2Z" fill="currentColor" />
      {/* South point (tall) */}
      <path d="M20 38L18 22.5H22L20 38Z" fill="currentColor" />
      {/* East point */}
      <path d="M38 20L22.5 18V22L38 20Z" fill="currentColor" />
      {/* West point */}
      <path d="M2 20L17.5 22V18L2 20Z" fill="currentColor" />
      {/* NE diagonal (shorter) */}
      <path d="M29.5 10.5L21.5 18.5L20 17L28 9L29.5 10.5Z" fill="currentColor" opacity="0.55" />
      {/* NW diagonal */}
      <path d="M10.5 10.5L18.5 18.5L20 17L12 9L10.5 10.5Z" fill="currentColor" opacity="0.55" />
      {/* SE diagonal */}
      <path d="M29.5 29.5L21.5 21.5L20 23L28 31L29.5 29.5Z" fill="currentColor" opacity="0.55" />
      {/* SW diagonal */}
      <path d="M10.5 29.5L18.5 21.5L20 23L12 31L10.5 29.5Z" fill="currentColor" opacity="0.55" />
      {/* Centre dot */}
      <circle cx="20" cy="20" r="1.8" fill="currentColor" />
    </svg>
  )
}
```

- [ ] **Step 2: Write `src/components/ui/GoldButton.tsx`**

```tsx
import Link from 'next/link'
import { ReactNode } from 'react'

interface GoldButtonProps {
  href?: string
  onClick?: () => void
  variant?: 'filled' | 'outline' | 'ghost'
  children: ReactNode
  className?: string
  external?: boolean
}

export function GoldButton({
  href,
  onClick,
  variant = 'outline',
  children,
  className = '',
  external = false,
}: GoldButtonProps) {
  const base =
    'inline-flex items-center gap-2 px-6 py-3 text-sm tracking-widest uppercase font-body font-medium transition-all duration-300 cursor-pointer'

  const variants = {
    filled: 'bg-nomad-gold text-nomad-black hover:bg-nomad-gold-dim',
    outline: 'border border-nomad-gold text-nomad-gold hover:bg-nomad-gold hover:text-nomad-black',
    ghost: 'border border-nomad-cream/30 text-nomad-cream hover:border-nomad-gold hover:text-nomad-gold',
  }

  const cls = `${base} ${variants[variant]} ${className}`

  if (href) {
    if (external || href.startsWith('http') || href.startsWith('tel:') || href.startsWith('mailto:')) {
      return (
        <a href={href} className={cls} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined}>
          {children}
        </a>
      )
    }
    return <Link href={href} className={cls}>{children}</Link>
  }

  return (
    <button onClick={onClick} className={cls} type="button">
      {children}
    </button>
  )
}
```

- [ ] **Step 3: Write `src/components/ui/StarRating.tsx`**

```tsx
interface StarRatingProps {
  rating: number
}

export function StarRating({ rating }: StarRatingProps) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill={i < rating ? '#C8922A' : 'none'}
          stroke="#C8922A"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  )
}
```

- [ ] **Step 4: Write `src/components/ui/LanguageSwitcher.tsx`**

```tsx
'use client'
import { usePathname, useRouter } from 'next/navigation'
import { routing } from '@/i18n/routing'

const labels: Record<string, string> = {
  en: 'EN',
  es: 'ES',
  de: 'DE',
  sv: 'SV',
}

interface LanguageSwitcherProps {
  currentLocale: string
}

export function LanguageSwitcher({ currentLocale }: LanguageSwitcherProps) {
  const router = useRouter()
  const pathname = usePathname()

  function switchLocale(locale: string) {
    // Replace current locale segment in path
    const segments = pathname.split('/')
    segments[1] = locale
    router.push(segments.join('/'))
  }

  return (
    <div className="flex items-center gap-1">
      {routing.locales.map((locale, i) => (
        <span key={locale} className="flex items-center gap-1">
          <button
            onClick={() => switchLocale(locale)}
            className={`text-xs tracking-widest uppercase transition-colors duration-200 ${
              locale === currentLocale
                ? 'text-nomad-gold font-medium'
                : 'text-nomad-mist hover:text-nomad-cream'
            }`}
          >
            {labels[locale]}
          </button>
          {i < routing.locales.length - 1 && (
            <span className="text-nomad-mist/40 text-xs">·</span>
          )}
        </span>
      ))}
    </div>
  )
}
```

- [ ] **Step 5: Write `src/components/providers/LenisProvider.tsx`**

```tsx
'use client'
import { useEffect, ReactNode } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '@/hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

export function LenisProvider({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) return // No smooth scroll for prefers-reduced-motion

    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
    })

    lenis.on('scroll', () => ScrollTrigger.update())

    const tick = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
    }
  }, [reduced])

  return <>{children}</>
}
```

- [ ] **Step 6: Type-check**

```powershell
npx tsc --noEmit
```

Expected: No errors.

- [ ] **Step 7: Commit**

```powershell
git add -A
git commit -m "feat: add UI primitives (CompassLogo, GoldButton, StarRating, LanguageSwitcher) and LenisProvider"
```

---

## Task 6: Layout Components — Nav, StatusBar, Footer

**Files:**
- Create: `src/components/layout/Nav.tsx`
- Create: `src/components/layout/StatusBar.tsx`
- Create: `src/components/layout/Footer.tsx`

**Interfaces:**
- `Nav`: `locale: string`
- `StatusBar`: no props (reads live time server-side)
- `Footer`: `locale: string`

- [ ] **Step 1: Write `src/components/layout/Nav.tsx`**

```tsx
'use client'
import { useEffect, useRef, useState } from 'react'
import { useTranslations } from 'next-intl'
import { CompassLogo } from '@/components/ui/CompassLogo'
import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher'
import { motion, AnimatePresence } from 'framer-motion'

interface NavProps {
  locale: string
}

export function Nav({ locale }: NavProps) {
  const t = useTranslations('nav')
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const links = [
    { href: '#story', label: t('story') },
    { href: '#menu', label: t('menu') },
    { href: '#gallery', label: t('gallery') },
    { href: '#find-us', label: t('findUs') },
  ]

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 h-16 flex items-center px-6 md:px-10 transition-all duration-500 ${
          scrolled ? 'bg-nomad-void border-b border-nomad-gold/15' : 'bg-transparent'
        }`}
      >
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 text-nomad-gold shrink-0">
          <CompassLogo size={28} />
          <span className="font-display text-xl font-semibold tracking-wider text-nomad-white">
            NOMAD
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8 mx-auto">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-xs tracking-widest uppercase text-nomad-mist hover:text-nomad-gold transition-colors duration-200"
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* Right side */}
        <div className="hidden md:flex items-center gap-6 ml-auto">
          <LanguageSwitcher currentLocale={locale} />
          <a
            href="tel:+34971964547"
            className="text-xs tracking-widest text-nomad-mist hover:text-nomad-gold transition-colors duration-200"
          >
            +34 971 964 547
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(true)}
          className="ml-auto md:hidden text-nomad-cream p-2"
          aria-label="Open menu"
        >
          <span className="block w-5 h-px bg-current mb-1.5" />
          <span className="block w-5 h-px bg-current mb-1.5" />
          <span className="block w-3.5 h-px bg-current" />
        </button>
      </header>

      {/* Mobile overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-nomad-black flex flex-col p-8"
          >
            <button
              onClick={() => setMenuOpen(false)}
              className="self-end text-nomad-mist hover:text-nomad-cream text-3xl leading-none mb-12"
              aria-label="Close menu"
            >
              ×
            </button>
            <nav className="flex flex-col gap-8">
              {links.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="font-display text-5xl text-nomad-white hover:text-nomad-gold transition-colors"
                >
                  {l.label}
                </motion.a>
              ))}
            </nav>
            <div className="mt-auto">
              <LanguageSwitcher currentLocale={locale} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
```

- [ ] **Step 2: Write `src/components/layout/StatusBar.tsx`**

```tsx
import { getOpenStatus } from '@/lib/openStatus'
import { CompassLogo } from '@/components/ui/CompassLogo'

export function StatusBar() {
  const { isOpen, label } = getOpenStatus()

  return (
    <div className="sticky top-16 z-40 h-10 bg-nomad-void border-b border-nomad-gold/10 flex items-center justify-between px-6 md:px-10">
      <div className="flex items-center gap-2.5">
        <span
          className={`w-1.5 h-1.5 rounded-full ${isOpen ? 'bg-green-400' : 'bg-nomad-mist'}`}
          aria-hidden="true"
        />
        <span className="text-xs tracking-widest uppercase text-nomad-mist font-body">
          {label}
        </span>
      </div>
      <CompassLogo size={18} className="text-nomad-gold/40 animate-spin [animation-duration:20s]" />
    </div>
  )
}
```

- [ ] **Step 3: Write `src/components/layout/Footer.tsx`**

```tsx
import { useTranslations } from 'next-intl'
import { CompassLogo } from '@/components/ui/CompassLogo'
import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher'

interface FooterProps {
  locale: string
}

export function Footer({ locale }: FooterProps) {
  const t = useTranslations('footer')

  return (
    <footer className="bg-nomad-black border-t border-nomad-gold/10 py-16 px-6 text-center">
      <CompassLogo size={72} className="text-nomad-gold/15 mx-auto mb-6" />

      <p className="font-display text-lg text-nomad-mist tracking-wider mb-4">
        {t('tagline')}
      </p>

      <a
        href="https://www.instagram.com/nomadurbanfood"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block text-xs tracking-widest uppercase text-nomad-gold hover:text-nomad-gold-dim transition-colors mb-8"
      >
        @nomadurbanfood
      </a>

      <div className="flex justify-center mb-6">
        <LanguageSwitcher currentLocale={locale} />
      </div>

      <p className="text-xs text-nomad-mist/50">{t('copy')}</p>
    </footer>
  )
}
```

- [ ] **Step 4: Commit**

```powershell
git add -A
git commit -m "feat: add Nav, StatusBar and Footer layout components"
```

---

## Task 7: Root Layouts + JSON-LD

**Files:**
- Modify: `src/app/layout.tsx`
- Create: `src/app/[locale]/layout.tsx`
- Create: `src/app/[locale]/page.tsx` (shell)

**Interfaces:**
- Produces: `<html lang={locale}>` with fonts applied, `NextIntlClientProvider` wrapping, JSON-LD in `<head>`, `LenisProvider` wrapping children

- [ ] **Step 1: Write `src/app/layout.tsx`**

```tsx
import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://nomadurbanfood.com'),
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children
}
```

- [ ] **Step 2: Write `src/app/[locale]/layout.tsx`**

```tsx
import { NextIntlClientProvider } from 'next-intl'
import { getMessages, getTranslations } from 'next-intl/server'
import { Cormorant_Garamond, DM_Sans } from 'next/font/google'
import type { Metadata } from 'next'
import { routing } from '@/i18n/routing'
import { LenisProvider } from '@/components/providers/LenisProvider'
import { localBusinessJsonLd } from '@/lib/structuredData'
import { Nav } from '@/components/layout/Nav'
import { StatusBar } from '@/components/layout/StatusBar'
import { Footer } from '@/components/layout/Footer'
import '../globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-body',
  display: 'swap',
})

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'hero' })

  const descriptions: Record<string, string> = {
    en: 'Global flavours in the heart of Puerto de Alcudia, Mallorca. Gyozas, tacos, bao, woks and signature cocktails. Open Mon–Wed & Fri–Sun 4 PM – 12 AM.',
    es: 'Sabores del mundo en el corazón de Puerto de Alcudia, Mallorca. Gyozas, tacos, bao, woks y cócteles. Abierto Lun–Mié y Vie–Dom 16:00–00:00.',
    de: 'Globale Aromen im Herzen von Puerto de Alcudia, Mallorca. Gyozas, Tacos, Bao, Woks und Signature-Cocktails. Geöffnet Mo–Mi & Fr–So 16:00–00:00.',
    sv: 'Globala smaker i hjärtat av Puerto de Alcudia, Mallorca. Gyozas, tacos, bao, woks och signaturcocktails. Öppet mån–ons & fre–sön 16:00–00:00.',
  }

  return {
    title: 'Nomad Urban Food — Global Flavours · Puerto de Alcudia',
    description: descriptions[locale] ?? descriptions.en,
    openGraph: {
      title: 'Nomad Urban Food Restaurante',
      description: descriptions[locale] ?? descriptions.en,
      images: [{ url: '/images/restaurant-front.png', width: 1200, height: 630 }],
      locale,
      type: 'website',
    },
  }
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const messages = await getMessages()

  return (
    <html
      lang={locale}
      className={`${cormorant.variable} ${dmSans.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
      </head>
      <body className="bg-nomad-black font-body antialiased">
        <NextIntlClientProvider messages={messages}>
          <LenisProvider>
            <Nav locale={locale} />
            <StatusBar />
            {children}
            <Footer locale={locale} />
          </LenisProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
```

- [ ] **Step 3: Write shell `src/app/[locale]/page.tsx`**

```tsx
export default function HomePage() {
  return (
    <main>
      <div className="h-screen flex items-center justify-center text-nomad-gold font-display text-4xl">
        NOMAD — sections loading…
      </div>
    </main>
  )
}
```

- [ ] **Step 4: Run dev and verify nav + statusbar appear**

```powershell
npm run dev
```

Open http://localhost:3000 — verify: dark background, nav with compass logo, status bar below nav with open/closed label.

- [ ] **Step 5: Commit**

```powershell
git add -A
git commit -m "feat: add locale layout with next-intl, fonts, JSON-LD and layout components wired"
```

---

## Task 8: Hero Section

**Files:**
- Create: `src/components/sections/Hero.tsx`
- Modify: `src/app/[locale]/page.tsx`

**Interfaces:**
- Produces: Full-viewport hero with video background, animated text entrance, two CTAs, scroll chevron

- [ ] **Step 1: Write `src/components/sections/Hero.tsx`**

```tsx
'use client'
import { useEffect, useRef } from 'react'
import { useTranslations } from 'next-intl'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { GoldButton } from '@/components/ui/GoldButton'
import { useReducedMotion } from '@/hooks/useReducedMotion'

export function Hero() {
  const t = useTranslations('hero')
  const reduced = useReducedMotion()
  const chevronRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (reduced || !chevronRef.current) return
    gsap.to(chevronRef.current, {
      y: 8,
      repeat: -1,
      yoyo: true,
      duration: 1,
      ease: 'power1.inOut',
    })
    return () => gsap.killTweensOf(chevronRef.current)
  }, [reduced])

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15, delayChildren: 0.3 } },
  }

  const itemVariants = reduced
    ? {}
    : {
        hidden: { opacity: 0, y: 40 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.25, 0.1, 0.25, 1] } },
      }

  return (
    <section id="hero" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Video background */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src="/videos/hero.mp4"
        autoPlay
        muted
        loop
        playsInline
        poster="/images/restaurant-front.png"
        aria-hidden="true"
      />

      {/* Gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, rgba(10,10,10,0.35) 0%, rgba(10,10,10,0.6) 50%, #0A0A0A 100%)',
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <motion.div
        className="relative z-10 text-center px-6 max-w-5xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.p
          variants={itemVariants}
          className="font-body text-[11px] tracking-[0.3em] uppercase text-nomad-gold mb-6"
        >
          {t('location')}
        </motion.p>

        <motion.h1
          variants={itemVariants}
          className="font-display font-bold leading-[0.88] mb-2 text-nomad-white"
          style={{ fontSize: 'clamp(64px, 13vw, 160px)' }}
        >
          {t('line1')}
        </motion.h1>

        <motion.h1
          variants={itemVariants}
          className="font-display font-bold leading-[0.88] mb-8 text-nomad-gold"
          style={{ fontSize: 'clamp(64px, 13vw, 160px)' }}
        >
          {t('line2')}
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="font-body text-nomad-cream text-lg md:text-xl mb-10 max-w-lg mx-auto"
        >
          {t('sub')}
        </motion.p>

        <motion.div variants={itemVariants} className="flex flex-wrap gap-4 justify-center">
          <GoldButton href="#find-us" variant="outline">{t('ctaFind')}</GoldButton>
          <GoldButton href="#menu" variant="ghost">{t('ctaMenu')}</GoldButton>
        </motion.div>
      </motion.div>

      {/* Scroll chevron */}
      <div
        ref={chevronRef}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-nomad-gold/70"
        aria-hidden="true"
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M4 7l6 6 6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Update `src/app/[locale]/page.tsx`**

```tsx
import { Hero } from '@/components/sections/Hero'

export default function HomePage() {
  return (
    <main>
      <Hero />
    </main>
  )
}
```

- [ ] **Step 3: Verify in browser**

Open http://localhost:3000 — verify: full-viewport video background with gradient, large display text, two buttons, compass in nav, scroll chevron animating.

- [ ] **Step 4: Commit**

```powershell
git add -A
git commit -m "feat: add Hero section with video background and Framer Motion entrance"
```

---

## Task 9: Concept + Signature Dish Sections

**Files:**
- Create: `src/components/sections/Concept.tsx`
- Create: `src/components/sections/SignatureDish.tsx`
- Modify: `src/app/[locale]/page.tsx`

- [ ] **Step 1: Write `src/components/sections/Concept.tsx`**

```tsx
'use client'
import { useRef, useEffect } from 'react'
import { useTranslations } from 'next-intl'
import { motion, useInView } from 'framer-motion'
import Image from 'next/image'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '@/hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

export function Concept() {
  const t = useTranslations('concept')
  const sectionRef = useRef<HTMLElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const inView = useInView(sectionRef, { once: true, margin: '-100px' })

  useEffect(() => {
    if (reduced || !imageRef.current || !sectionRef.current) return

    const ctx = gsap.context(() => {
      gsap.to(imageRef.current, {
        yPercent: -15,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [reduced])

  const fadeUp = reduced
    ? {}
    : {
        hidden: { opacity: 0, y: 40 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
      }

  return (
    <section
      id="story"
      ref={sectionRef}
      className="py-24 md:py-32 px-6 md:px-10 lg:px-20 max-w-screen-xl mx-auto"
    >
      <div className="grid md:grid-cols-[2fr_3fr] gap-12 md:gap-20 items-center">
        {/* Image */}
        <div className="relative overflow-hidden aspect-[3/4] rounded-sm">
          <div ref={imageRef} className="absolute inset-[-10%] w-[120%] h-[120%]">
            <Image
              src="/images/restaurant-front.png"
              alt="Nomad Urban Food terrace by night"
              fill
              sizes="(max-width: 768px) 100vw, 40vw"
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* Text */}
        <motion.div
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
        >
          <motion.p variants={fadeUp} className="text-[11px] tracking-[0.3em] uppercase text-nomad-gold mb-3 font-body">
            {t('number')} · {t('label')}
          </motion.p>

          <motion.h2
            variants={fadeUp}
            className="font-display font-bold text-nomad-white leading-tight mb-8"
            style={{ fontSize: 'clamp(36px, 5vw, 72px)' }}
          >
            {t('heading')}
          </motion.h2>

          <motion.p variants={fadeUp} className="text-nomad-cream/80 font-body leading-relaxed mb-5">
            {t('p1')}
          </motion.p>
          <motion.p variants={fadeUp} className="text-nomad-cream/80 font-body leading-relaxed mb-5">
            {t('p2')}
          </motion.p>
          <motion.p variants={fadeUp} className="text-nomad-cream/80 font-body leading-relaxed mb-10">
            {t('p3')}
          </motion.p>

          {/* Pull quote */}
          <motion.blockquote
            variants={fadeUp}
            className="border-l-2 border-nomad-gold pl-6"
          >
            <p className="font-display italic text-2xl md:text-3xl text-nomad-gold">
              &ldquo;{t('quote')}&rdquo;
            </p>
          </motion.blockquote>
        </motion.div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Write `src/components/sections/SignatureDish.tsx`**

```tsx
'use client'
import { useRef, useEffect } from 'react'
import { useTranslations } from 'next-intl'
import { motion, useInView } from 'framer-motion'
import Image from 'next/image'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { GoldButton } from '@/components/ui/GoldButton'
import { useReducedMotion } from '@/hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

export function SignatureDish() {
  const t = useTranslations('signature')
  const sectionRef = useRef<HTMLElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const inView = useInView(sectionRef, { once: true, margin: '-80px' })

  useEffect(() => {
    if (reduced || !imageRef.current || !sectionRef.current) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        imageRef.current,
        { scale: 1.08 },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'center center',
            scrub: true,
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [reduced])

  const fadeUp = reduced
    ? {}
    : {
        hidden: { opacity: 0, y: 30 },
        visible: (i: number) => ({
          opacity: 1,
          y: 0,
          transition: { duration: 0.7, delay: i * 0.1 },
        }),
      }

  return (
    <section
      ref={sectionRef}
      className="bg-nomad-void overflow-hidden"
    >
      <div className="grid md:grid-cols-2 min-h-[70vh]">
        {/* Image */}
        <div ref={imageRef} className="relative min-h-[50vh] md:min-h-0 overflow-hidden">
          <Image
            src="/images/food-gambas.png"
            alt="Gambas Chili Garlic — NOMAD signature dish"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(to right, transparent 60%, #111111)' }}
            aria-hidden="true"
          />
        </div>

        {/* Text */}
        <motion.div
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="flex flex-col justify-center px-8 md:px-16 py-16"
        >
          <motion.p custom={0} variants={fadeUp} className="text-[11px] tracking-[0.3em] uppercase text-nomad-gold mb-4 font-body">
            {t('eyebrow')}
          </motion.p>

          <motion.h2
            custom={1}
            variants={fadeUp}
            className="font-display font-bold text-nomad-white leading-tight mb-3"
            style={{ fontSize: 'clamp(40px, 6vw, 90px)' }}
          >
            {t('name')}
          </motion.h2>

          <motion.p custom={2} variants={fadeUp} className="text-3xl text-nomad-gold font-display mb-6">
            {t('price')}
          </motion.p>

          <motion.p custom={3} variants={fadeUp} className="text-nomad-cream/80 font-body leading-relaxed mb-10 max-w-sm">
            {t('desc')}
          </motion.p>

          <motion.div custom={4} variants={fadeUp}>
            <GoldButton href="#menu" variant="outline">
              {t('cta')} →
            </GoldButton>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
```

- [ ] **Step 3: Add to page**

```tsx
import { Hero } from '@/components/sections/Hero'
import { Concept } from '@/components/sections/Concept'
import { SignatureDish } from '@/components/sections/SignatureDish'

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Concept />
      <SignatureDish />
    </main>
  )
}
```

- [ ] **Step 4: Verify in browser — scroll through hero → concept (parallax image) → signature dish (scale-in)**

- [ ] **Step 5: Commit**

```powershell
git add -A
git commit -m "feat: add Concept and SignatureDish sections with GSAP parallax"
```

---

## Task 10: Menu Section

**Files:**
- Create: `src/components/sections/MenuSection.tsx`
- Modify: `src/app/[locale]/page.tsx`

- [ ] **Step 1: Write `src/components/sections/MenuSection.tsx`**

```tsx
'use client'
import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { motion, AnimatePresence } from 'framer-motion'
import {
  menuStarters,
  menuMains,
  menuDesserts,
  menuDrinks,
  type MenuItem,
  type DrinkItem,
} from '@/data/menu'

type TabKey = 'starters' | 'mains' | 'desserts' | 'drinks'

function isDrinkItem(item: MenuItem | DrinkItem): item is DrinkItem {
  return 'bottle' in item
}

function MenuRow({ item }: { item: MenuItem | DrinkItem }) {
  if (isDrinkItem(item)) {
    return (
      <div className="flex items-baseline justify-between py-4 border-b border-nomad-gold/10">
        <p className="font-body font-medium text-nomad-cream">{item.name}</p>
        <div className="flex gap-4 text-sm text-nomad-mist shrink-0 ml-4">
          {item.bottle && <span>{item.bottle}</span>}
          {item.glass && <span className="text-nomad-gold/70">{item.glass}</span>}
        </div>
      </div>
    )
  }

  return (
    <div className="flex items-start justify-between py-4 border-b border-nomad-gold/10 gap-4">
      <div>
        <p className="font-body font-medium text-nomad-cream mb-0.5">{item.name}</p>
        <p className="font-body text-sm text-nomad-mist leading-snug">{item.description}</p>
      </div>
      <span className="text-nomad-gold font-body font-medium shrink-0">{item.price}</span>
    </div>
  )
}

export function MenuSection() {
  const t = useTranslations('menu')
  const tTabs = useTranslations('menu.tabs')
  const [activeTab, setActiveTab] = useState<TabKey>('starters')

  const tabs: { key: TabKey; label: string }[] = [
    { key: 'starters', label: tTabs('starters') },
    { key: 'mains', label: tTabs('mains') },
    { key: 'desserts', label: tTabs('desserts') },
    { key: 'drinks', label: tTabs('drinks') },
  ]

  const tabItems: Record<TabKey, (MenuItem | DrinkItem)[]> = {
    starters: menuStarters,
    mains: menuMains,
    desserts: menuDesserts,
    drinks: menuDrinks,
  }

  return (
    <section id="menu" className="bg-nomad-black py-24 md:py-32 px-6 md:px-10">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <p className="text-[11px] tracking-[0.3em] uppercase text-nomad-gold mb-3 font-body">
          {t('number')} · {t('sub')}
        </p>
        <h2
          className="font-display font-bold text-nomad-white leading-tight mb-12"
          style={{ fontSize: 'clamp(36px, 5vw, 64px)' }}
        >
          {t('heading')}
        </h2>

        {/* Tabs */}
        <div className="flex gap-0 border-b border-nomad-gold/15 mb-8 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`relative pb-3 px-4 text-sm tracking-wide font-body whitespace-nowrap transition-colors duration-200 ${
                activeTab === tab.key ? 'text-nomad-gold' : 'text-nomad-mist hover:text-nomad-cream'
              }`}
            >
              {tab.label}
              {activeTab === tab.key && (
                <motion.span
                  layoutId="menu-tab-indicator"
                  className="absolute bottom-0 left-0 right-0 h-px bg-nomad-gold"
                />
              )}
            </button>
          ))}
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            {tabItems[activeTab].map((item, i) => (
              <MenuRow key={i} item={item} />
            ))}
          </motion.div>
        </AnimatePresence>

        <p className="mt-8 text-xs text-nomad-mist/60 font-body">{t('note')}</p>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Add to page**

```tsx
import { Hero } from '@/components/sections/Hero'
import { Concept } from '@/components/sections/Concept'
import { SignatureDish } from '@/components/sections/SignatureDish'
import { MenuSection } from '@/components/sections/MenuSection'

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Concept />
      <SignatureDish />
      <MenuSection />
    </main>
  )
}
```

- [ ] **Step 3: Verify animated tab switching and all menu items render**

- [ ] **Step 4: Commit**

```powershell
git add -A
git commit -m "feat: add Menu section with animated Framer Motion tabs"
```

---

## Task 11: Gallery Horizontal Scroll

**Files:**
- Create: `src/components/sections/Gallery.tsx`
- Modify: `src/app/[locale]/page.tsx`

- [ ] **Step 1: Write `src/components/sections/Gallery.tsx`**

```tsx
'use client'
import { useRef, useEffect } from 'react'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '@/hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

const galleryImages = [
  { src: '/images/interior-01.png', alt: 'Nomad interior — compass logo wall', width: 500 },
  { src: '/images/food-tacos.png', alt: 'Taco Mexicano', width: 420 },
  { src: '/images/restaurant-front.png', alt: 'Nomad terrace at night', width: 560 },
  { src: '/images/food-wings.png', alt: 'Alitas Asiáticas', width: 420 },
  { src: '/images/interior-02.png', alt: 'Nomad interior ambiance', width: 500 },
  { src: '/images/food-bao.png', alt: 'Bao in bamboo steamer', width: 380 },
  { src: '/images/food-croquettes.png', alt: 'Nomad Croquets', width: 400 },
  { src: '/images/food-drinks.png', alt: 'Cocktails at Nomad', width: 400 },
]

export function Gallery() {
  const t = useTranslations('gallery')
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (!trackRef.current || !sectionRef.current) return

    if (reduced) return // static scroll on reduced motion

    const track = trackRef.current
    const section = sectionRef.current

    const ctx = gsap.context(() => {
      const totalWidth = track.scrollWidth - window.innerWidth

      gsap.to(track, {
        x: () => -totalWidth,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${totalWidth}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      })
    }, section)

    return () => ctx.revert()
  }, [reduced])

  return (
    <section id="gallery" ref={sectionRef} className="bg-nomad-black overflow-hidden">
      {/* Section header — visible before pin */}
      <div className="px-6 md:px-10 pt-24 pb-10">
        <p className="text-[11px] tracking-[0.3em] uppercase text-nomad-gold mb-3 font-body">
          {t('number')}
        </p>
        <h2
          className="font-display font-bold text-nomad-white"
          style={{ fontSize: 'clamp(32px, 4vw, 56px)' }}
        >
          {t('heading')}
        </h2>
      </div>

      {/* Scrolling strip */}
      <div
        ref={trackRef}
        className={`flex gap-4 px-6 pb-16 items-end ${reduced ? 'flex-wrap' : ''}`}
        style={{ width: reduced ? '100%' : 'max-content' }}
      >
        {galleryImages.map((img, i) => (
          <div
            key={i}
            className="relative shrink-0 overflow-hidden rounded-sm"
            style={{ width: img.width, height: 520 }}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes="500px"
              className="object-cover transition-transform duration-700 hover:scale-105"
              loading="lazy"
            />
            <div
              className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end p-4"
              style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 60%)' }}
            >
              <p className="text-xs tracking-widest uppercase text-nomad-cream font-body">{img.alt}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Add to page**

```tsx
import { Hero } from '@/components/sections/Hero'
import { Concept } from '@/components/sections/Concept'
import { SignatureDish } from '@/components/sections/SignatureDish'
import { MenuSection } from '@/components/sections/MenuSection'
import { Gallery } from '@/components/sections/Gallery'

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Concept />
      <SignatureDish />
      <MenuSection />
      <Gallery />
    </main>
  )
}
```

- [ ] **Step 3: Verify horizontal scroll — scroll past gallery section, images glide horizontally**

- [ ] **Step 4: Commit**

```powershell
git add -A
git commit -m "feat: add Gallery horizontal scroll section with GSAP ScrollTrigger pin"
```

---

## Task 12: Atmosphere Moment + Reviews

**Files:**
- Create: `src/components/sections/AtmosphereMoment.tsx`
- Create: `src/components/sections/Reviews.tsx`
- Modify: `src/app/[locale]/page.tsx`

- [ ] **Step 1: Write `src/components/sections/AtmosphereMoment.tsx`**

```tsx
'use client'
import { useRef, useEffect } from 'react'
import Image from 'next/image'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '@/hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

export function AtmosphereMoment() {
  const sectionRef = useRef<HTMLElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced || !imageRef.current || !sectionRef.current) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        imageRef.current,
        { yPercent: -10 },
        {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [reduced])

  return (
    <section
      ref={sectionRef}
      className="relative h-[80vh] md:h-screen flex items-center justify-center overflow-hidden"
      aria-hidden="true"
    >
      {/* Parallax image */}
      <div ref={imageRef} className="absolute inset-[-15%] w-[130%] h-[130%]">
        <Image
          src="/images/food-neon-bar.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
          loading="lazy"
        />
      </div>

      {/* Dark scrim */}
      <div className="absolute inset-0 bg-nomad-black/55" aria-hidden="true" />

      {/* Quote */}
      <div className="relative z-10 text-center px-6">
        <p
          className="font-display italic text-nomad-white leading-tight"
          style={{ fontSize: 'clamp(40px, 7vw, 96px)' }}
        >
          &ldquo;Amor, Alegría
        </p>
        <p
          className="font-display italic text-nomad-gold leading-tight"
          style={{ fontSize: 'clamp(40px, 7vw, 96px)' }}
        >
          y Cerveza Fría&rdquo;
        </p>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Write `src/components/sections/Reviews.tsx`**

```tsx
'use client'
import { useRef } from 'react'
import { useTranslations } from 'next-intl'
import { motion, useInView } from 'framer-motion'
import { reviews } from '@/data/reviews'
import { StarRating } from '@/components/ui/StarRating'
import { useReducedMotion } from '@/hooks/useReducedMotion'

const TRUNCATE_AT = 160

function ReviewCard({ item, index, reduced }: { item: (typeof reviews)[0]; index: number; reduced: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const truncated = item.text.length > TRUNCATE_AT ? item.text.slice(0, TRUNCATE_AT) + '…' : item.text

  return (
    <motion.div
      ref={ref}
      initial={reduced ? false : { opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: (index % 3) * 0.1 }}
      className="bg-nomad-black border border-nomad-gold/10 rounded-sm p-6 flex flex-col gap-3"
    >
      <StarRating rating={item.rating} />
      <p className="text-nomad-cream/85 font-body text-sm leading-relaxed flex-1">&ldquo;{truncated}&rdquo;</p>
      <div className="flex items-center justify-between mt-2">
        <p className="text-nomad-cream font-body font-medium text-sm">{item.name}</p>
        <time className="text-nomad-mist text-xs font-body">{item.date}</time>
      </div>
    </motion.div>
  )
}

export function Reviews() {
  const t = useTranslations('reviews')
  const reduced = useReducedMotion()

  return (
    <section className="bg-nomad-void py-24 md:py-32 px-6 md:px-10">
      <div className="max-w-screen-xl mx-auto">
        <p className="text-[11px] tracking-[0.3em] uppercase text-nomad-gold mb-3 font-body">
          {t('number')}
        </p>
        <h2
          className="font-display font-bold text-nomad-white mb-14"
          style={{ fontSize: 'clamp(32px, 4vw, 56px)' }}
        >
          {t('heading')}
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map((review, i) => (
            <ReviewCard key={review.id} item={review} index={i} reduced={reduced} />
          ))}
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 3: Add both to page**

```tsx
import { Hero } from '@/components/sections/Hero'
import { Concept } from '@/components/sections/Concept'
import { SignatureDish } from '@/components/sections/SignatureDish'
import { MenuSection } from '@/components/sections/MenuSection'
import { Gallery } from '@/components/sections/Gallery'
import { AtmosphereMoment } from '@/components/sections/AtmosphereMoment'
import { Reviews } from '@/components/sections/Reviews'

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Concept />
      <SignatureDish />
      <MenuSection />
      <Gallery />
      <AtmosphereMoment />
      <Reviews />
    </main>
  )
}
```

- [ ] **Step 4: Commit**

```powershell
git add -A
git commit -m "feat: add AtmosphereMoment parallax section and Reviews grid"
```

---

## Task 13: Find Us Section + Map

**Files:**
- Create: `src/components/sections/FindUs.tsx`
- Modify: `src/app/[locale]/page.tsx` (final assembly)

- [ ] **Step 1: Write `src/components/sections/FindUs.tsx`**

```tsx
import { useTranslations } from 'next-intl'
import { GoldButton } from '@/components/ui/GoldButton'

const MAPS_EMBED_URL =
  'https://maps.google.com/maps?q=39.841901,3.1313318&hl=en&z=17&output=embed'

const MAPS_DIRECTIONS_URL =
  'https://maps.app.goo.gl/xoiUgFvKcdCzSFm27'

const hours = [
  { dayKey: 'monWed', value: '4 PM – 12 AM' },
  { dayKey: 'friSun', value: '4 PM – 12 AM' },
  { dayKey: 'thu', valueKey: 'thuValue' },
] as const

export function FindUs() {
  const t = useTranslations('findUs')

  return (
    <section id="find-us" className="bg-nomad-black py-24 md:py-32 px-6 md:px-10">
      <div className="max-w-screen-xl mx-auto grid md:grid-cols-2 gap-12 md:gap-20 items-start">
        {/* Info */}
        <div>
          <p className="text-[11px] tracking-[0.3em] uppercase text-nomad-gold mb-3 font-body">
            {t('number')}
          </p>
          <h2
            className="font-display font-bold text-nomad-white mb-10"
            style={{ fontSize: 'clamp(32px, 4vw, 56px)' }}
          >
            {t('heading')}
          </h2>

          {/* Address */}
          <div className="flex gap-3 mb-8">
            <span className="text-nomad-gold mt-0.5" aria-hidden="true">◈</span>
            <p className="text-nomad-cream font-body leading-relaxed whitespace-pre-line">
              {t('address')}
            </p>
          </div>

          {/* Hours */}
          <div className="mb-10">
            <p className="text-xs tracking-widest uppercase text-nomad-mist mb-4 font-body">
              {t('hoursHeading')}
            </p>
            <div className="space-y-2">
              <div className="flex justify-between text-sm font-body">
                <span className="text-nomad-mist">{t('monWed')}</span>
                <span className="text-nomad-cream">{t('hours')}</span>
              </div>
              <div className="flex justify-between text-sm font-body">
                <span className="text-nomad-mist">{t('friSun')}</span>
                <span className="text-nomad-cream">{t('hours')}</span>
              </div>
              <div className="flex justify-between text-sm font-body">
                <span className="text-nomad-mist">{t('thu')}</span>
                <span className="text-nomad-mist/60">{t('thuValue')}</span>
              </div>
            </div>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3">
            <GoldButton href="tel:+34971964547" variant="outline">
              {t('callBtn')}
            </GoldButton>
            <GoldButton href="mailto:nomadurbanfood@gmail.com" variant="ghost">
              {t('emailBtn')}
            </GoldButton>
            <GoldButton href={MAPS_DIRECTIONS_URL} variant="filled" external>
              {t('directionsBtn')} →
            </GoldButton>
          </div>
        </div>

        {/* Map */}
        <div className="rounded-sm overflow-hidden h-80 md:h-[480px] border border-nomad-gold/10">
          <iframe
            src={MAPS_EMBED_URL}
            width="100%"
            height="100%"
            style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Nomad Urban Food location"
          />
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Final page assembly**

```tsx
import { Hero } from '@/components/sections/Hero'
import { Concept } from '@/components/sections/Concept'
import { SignatureDish } from '@/components/sections/SignatureDish'
import { MenuSection } from '@/components/sections/MenuSection'
import { Gallery } from '@/components/sections/Gallery'
import { AtmosphereMoment } from '@/components/sections/AtmosphereMoment'
import { Reviews } from '@/components/sections/Reviews'
import { FindUs } from '@/components/sections/FindUs'

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Concept />
      <SignatureDish />
      <MenuSection />
      <Gallery />
      <AtmosphereMoment />
      <Reviews />
      <FindUs />
    </main>
  )
}
```

- [ ] **Step 3: Verify full page scroll in browser — all 10 sections visible, map loads, CTAs work**

- [ ] **Step 4: Commit**

```powershell
git add -A
git commit -m "feat: add FindUs section with embedded map, hours and contact CTAs"
```

---

## Task 14: Compass Scroll Animation + GSAP Entrance Polish

**Files:**
- Modify: `src/components/layout/Nav.tsx` (compass rotation on scroll)
- Modify: `src/components/sections/Concept.tsx` (compass glow bg element)

- [ ] **Step 1: Add compass rotation in Nav on scroll**

In `src/components/layout/Nav.tsx`, add a ref and GSAP effect for the compass logo inside the nav. Add inside the component after the existing scroll listener `useEffect`:

```tsx
// Add to Nav.tsx, inside the component body:
const compassRef = useRef<HTMLSpanElement>(null)

useEffect(() => {
  if (typeof window === 'undefined') return
  const ctx = gsap.context(() => {
    gsap.to(compassRef.current, {
      rotation: 360,
      ease: 'none',
      scrollTrigger: {
        start: 'top top',
        end: 'max',
        scrub: 2,
      },
    })
  })
  return () => ctx.revert()
}, [])
```

Wrap the `<CompassLogo>` in the nav with `<span ref={compassRef} className="inline-flex">`:

```tsx
<a href="#" className="flex items-center gap-2.5 text-nomad-gold shrink-0">
  <span ref={compassRef} className="inline-flex">
    <CompassLogo size={28} />
  </span>
  <span className="font-display text-xl font-semibold tracking-wider text-nomad-white">
    NOMAD
  </span>
</a>
```

Also add to Nav.tsx imports: `import { gsap } from 'gsap'` and `import { ScrollTrigger } from 'gsap/ScrollTrigger'` and `import { useRef } from 'react'` (already imported — add `useRef` to the existing import).

- [ ] **Step 2: Add compass ambient glow to Concept section**

At the end of the right column `<motion.div>` in `Concept.tsx`, before the closing tag, add:

```tsx
{/* Ambient compass glow */}
<div
  className="absolute right-0 top-1/4 w-96 h-96 rounded-full pointer-events-none -z-10"
  style={{
    background: 'radial-gradient(circle, rgba(200,146,42,0.07) 0%, transparent 70%)',
  }}
  aria-hidden="true"
/>
```

Also add `relative` to the outer `<motion.div>` className in Concept (the text column div).

- [ ] **Step 3: Verify compass rotates slowly as user scrolls, glow is visible behind concept text**

- [ ] **Step 4: Commit**

```powershell
git add -A
git commit -m "feat: add GSAP compass scroll rotation and ambient glow polish"
```

---

## Task 15: Final Type-Check, Build Verification + Reduced Motion Audit

**Files:**
- No new files

- [ ] **Step 1: Run full type-check**

```powershell
npx tsc --noEmit
```

Expected: 0 errors.

- [ ] **Step 2: Run unit tests**

```powershell
npx vitest run
```

Expected: 3 passing (openStatus tests).

- [ ] **Step 3: Run production build**

```powershell
npm run build
```

Expected: Build completes successfully. Note any warnings and fix them (missing `alt` attributes, missing `key` props, etc).

- [ ] **Step 4: Reduced motion audit**

In Chrome DevTools → Rendering → Enable "Emulate CSS media feature prefers-reduced-motion: reduce". Scroll the full page. Verify:
- No GSAP animations playing
- No Framer Motion transitions
- All content visible (not hidden by opacity:0)
- Lenis is bypassed (native scroll works)

- [ ] **Step 5: Mobile audit**

Open DevTools → Toggle device toolbar → iPhone 14 Pro (390px). Scroll the full page. Verify:
- Nav hamburger works, overlay opens and closes
- Hero text scales correctly with `clamp`
- Horizontal gallery falls back to normal scroll (reduce motion) or works with touch
- All sections stack cleanly
- No horizontal overflow

- [ ] **Step 6: Fix any issues found in steps 3-5**

Common fixes:
- If gallery causes horizontal overflow on mobile: add `overflow-x: hidden` to `<body>` in globals.css
- If fonts not loading: verify `next/font` variables are applied to `<html>` element
- If `tsc` errors on `gsap.registerPlugin`: ensure it's only called at module level in client components

- [ ] **Step 7: Final commit**

```powershell
git add -A
git commit -m "feat: complete NOMAD URBAN FOOD website — all sections, i18n, animations, responsive"
```

---

## Self-Review Checklist

**Spec coverage:**
- ✅ Dark cinematic palette (#0A0A0A, gold accent) — Task 2
- ✅ Cormorant Garamond + DM Sans — Task 7
- ✅ Lenis + GSAP ScrollTrigger + Framer Motion — Tasks 5, 8–13
- ✅ EN/ES/DE/SV i18n — Task 3
- ✅ Nav with language switcher + phone — Task 6
- ✅ Status bar (open/closed) — Task 6
- ✅ Hero video + gradient — Task 8
- ✅ Concept/story + parallax — Task 9
- ✅ Signature dish feature — Task 9
- ✅ Menu with real items + tabs — Task 10
- ✅ Horizontal gallery scroll — Task 11
- ✅ Atmosphere neon quote — Task 12
- ✅ Reviews from real data — Task 12
- ✅ Find Us + map + hours + CTAs — Task 13
- ✅ Footer with compass — Task 6
- ✅ JSON-LD LocalBusiness — Task 7
- ✅ prefers-reduced-motion — Tasks 5, 8–13, 15
- ✅ next/image with sizes — all image tasks
- ✅ All assets from nomad-urban-food-restaurante/ — Task 1

**Type consistency check:**
- `getOpenStatus()` → `OpenStatus` used in StatusBar ✅
- `reviews: ReviewItem[]` consumed by Reviews component ✅
- `menuStarters/mains/desserts/drinks` consumed by MenuSection ✅
- `GoldButton.variant` values match definition ✅
- `LanguageSwitcher.currentLocale` matches `routing.locales` ✅

**No placeholders found** — all steps contain complete code.
