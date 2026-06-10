# AK Hydroizol — Projektový kontext pre Claude

## Čo je tento projekt
Next.js 16 (App Router, Turbopack) webstránka pre **AK HYDROIZOL** — firma na podrezávanie domov (hydroizolácia muriva).
Live: **https://akhydroizol.vercel.app** (Vercel projekt: `akhydroizol`, tím `lubomirserafin-5250`)
Deploy: `npx vercel --prod` z adresára projektu (bez git remote, priamy Vercel CLI deploy)

## Stack
- **Next.js 16.2.6** — App Router, Turbopack, Server Actions
- **Tailwind CSS v4** — `@theme {}` blok v `app/globals.css` (nie tailwind.config.js!)
- **Framer Motion** — SectionReveal (useInView), Hero stagger, FAQSection AnimatePresence
- **GSAP ScrollTrigger** — HeroParallax (lazy import, SSR safe)
- **Claude API** — streaming chatbot (`claude-haiku-4-5`), route: `app/api/chat/route.ts`
- **React Hook Form + Zod v4** — ContactSection, `@hookform/resolvers v5` (Standard Schema)
- **Resend** — email pri odoslaní formulára (`lib/contact-action.ts`)
- **Vitest + React Testing Library** — 20 testov v `__tests__/`

## Farebná paleta
- Primárna modrá: `#1A9AD6`
- Zlatý akcent: `#F5A623`
- Pozadie: `#060a14` → `#071220`
- Zelená (checkmarky): `#16a34a`
- Typography: DM Sans Bold (headings), Inter (body)

## Štruktúra stránky (page.tsx zhora dolu)
```
NavBar → Hero → TrustBar → ProblemSection → SolutionSection → BeforeAfter
→ ProcessSection → StatsSection → WhyUsSection → GallerySection
→ FAQSection → ContactSection → Footer → MobileStickyBar → ChatWidget
```

## Kľúčové súbory

### Sekcie
| Súbor | Popis |
|-------|-------|
| `components/sections/Hero.tsx` | Framer Motion stagger (5 deti), CTA tlačidlá, trust pills |
| `components/sections/HeroParallax.tsx` | GSAP ScrollTrigger parallax bg, lazy import |
| `components/sections/SolutionSection.tsx` | Video player: poster=`/frame-00-00-01.jpg`, video=`/podrezavanie-animacia.mp4` |
| `components/sections/BeforeAfter.tsx` | **Custom video slider** — `before.mp4` / `after.mp4`, loop autoplay, pointer events |
| `components/sections/FAQSection.tsx` | 10 Q&A, AnimatePresence accordion, FAQPage JSON-LD |
| `components/sections/ContactSection.tsx` | RHF + zodResolver, importuje z `lib/contact.ts` a `lib/contact-action.ts` |
| `components/sections/GallerySection.tsx` | Placeholder SVGs — klient dodá reálne fotky |

### Lib / hooks
| Súbor | Popis |
|-------|-------|
| `lib/contact.ts` | Zod schema — **BEZ** `'use server'` (importovateľné v testoch aj Client) |
| `lib/contact-action.ts` | `'use server'` — sendContactEmail cez Resend |
| `lib/jsonld.ts` | buildLocalBusiness / buildFAQPage / buildHowTo / buildService |
| `hooks/useCountUp.ts` | rAF animácia čísiel |
| `hooks/useChat.ts` | fetch /api/chat, ReadableStream, loading/error state |

### Public assets
| Súbor | Popis |
|-------|-------|
| `public/frame-00-00-01.jpg` | Poster pre SolutionSection (diagram s popiskami, title baked in) |
| `public/podrezavanie-animacia.mp4` | Animácia procesu podrezávania |
| `public/before.mp4` | Video PRED — vlhká tehlová stena (loop) |
| `public/after.mp4` | Video PO — čistá tehlová stena (loop) |

## Dôležité technické "gotchas"

### Tailwind v4
`@theme {}` blok generuje utility triedy — je to správne. Komponenty používajú JIT inline hex (`bg-[#1A9AD6]`) — zámerné.

### Next.js 16 + Turbopack — `'use server'`
`'use server'` na úrovni modulu NESMIE byť v súbore importovanom Client Componentmi.
→ Preto split: `lib/contact.ts` (schema) + `lib/contact-action.ts` (server action)

### BeforeAfter slider — ako funguje
```tsx
// "after" video = spodná vrstva (vždy plná šírka)
// "before" video = horná vrstva, clip-path: inset(0 ${100-sliderPos}% 0 0)
// Slider dragging cez Pointer Events (mouse + touch) s setPointerCapture
```
Videá: `public/before.mp4` (vlhká stena) a `public/after.mp4` (čistá stena)

### SolutionSection — DiagramCard
Poster `frame-00-00-01.jpg` má text "Ako funguje podrezávanie" VIZUÁLNE zapečený v obrázku.
→ Preto **žiadny** `<p>` caption pod obrázkom (bol by duplicitný).

### Scroll restoration
`app/layout.tsx` obsahuje `<script>` s `history.scrollRestoration = 'manual'; window.scrollTo(0, 0);`
→ Zabraňuje prehliadaču obnoviť starú scroll pozíciu.

## Environment premenné (.env.local — NIKDY do gitu)
```env
RESEND_API_KEY=re_...
CONTACT_EMAIL=info@akhydroizol.sk
ANTHROPIC_API_KEY=sk-ant-...
```
Na Vercel: Dashboard → Project → Settings → Environment Variables

## TODO — čo treba DOPLNIŤ pred live

### 🔴 Kritické
1. **Telefónne číslo** — nahradiť `+421 900 000 000` reálnym číslom (7× v kóde)
   - Global find & replace v: `NavBar.tsx`, `MobileStickyBar.tsx`, `Hero.tsx`,
     `BeforeAfter.tsx`, `WhyUsSection.tsx`, `ContactSection.tsx`, `Footer.tsx`

2. **Vercel env vars** — nastaviť `RESEND_API_KEY`, `ANTHROPIC_API_KEY`, `CONTACT_EMAIL`

3. **DNS** — A record `@` → `76.76.21.21`, CNAME `www` → `cname.vercel-dns.com`

### 🟡 Odporúčané
4. **GallerySection fotky** — nahradiť placeholder SVGs reálnymi fotkami
   - `components/sections/GallerySection.tsx` — aktualizovať src atribúty
   - Nahrať fotky do `public/gallery/`

5. **Google Maps embed** — `ContactSection.tsx` (hľadaj "Nahradiť Google Maps embedom")

6. **Hero video** — nahradiť placeholder záberom z reálnej práce

7. **Lighthouse audit** — cieľ ≥ 90 vo všetkých kategóriách

8. **Google Search Console** — po nastavení domény

## Spustenie lokálne
```bash
npm install
npm run dev -- --port 3456
# http://localhost:3456
```

## Testy
```bash
npm test        # 20 testov — musia byť zelené pred deployom
npm run test:watch
```

## Deploy
```bash
npx vercel --prod
# Na inom PC:
npx vercel --prod --token <VERCEL_TOKEN>
```

## Git história (skrátená)
```
cb1329d feat: add before/after loop videos for slider section
048afbc feat: replace react-compare-image with custom video slider
ff89023 fix: use diagram poster image, fix scroll restoration
61a1273 feat: add Vercel redirects
f00d420 feat: add meta tags, sitemap, robots.txt
... (celá implementácia 28 taskov z pôvodného plánu) ...
d98a11b feat: scaffold Next.js 15 project with Vitest
```
