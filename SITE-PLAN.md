# SITE-012 — GameForge: Gaming Accessories & Peripherals

## Brand Positioning

- **Brand Name**: GameForge
- **Domain**: gameforge.shop
- **Target Audience**: PC and console gamers age 16-35, streamers, esports enthusiasts, PC builders. US-based, $30k-$80k income, buy peripherals for competitive advantage and aesthetics.
- **Brand Tone**: Energetic, technical, bold, competitive. Not childish — precision-engineered gear for serious players.
- **Competitive References**: Razer.com, Drop.com, Keychron.com, GloriousPCGaming.com

## Categories (5)

| Slug | Name | Description | Target Products |
|------|------|-------------|----------------|
| keycaps-switches | Keycaps & Switches | Custom keycap sets, mechanical switches, switch pullers, keyboard mods | 25 |
| mousepads-deskpads | Mousepads & Deskpads | XL desk pads, gaming mousepads, RGB mousepads, corded desk surfaces | 25 |
| rgb-lighting | RGB Lighting | LED strips, RGB light bars, ambient backlighting, PC case lighting kits | 25 |
| controller-grips | Controller Grips & Accessories | Controller grips, thumb grips, trigger extenders, carrying cases, thumbstick caps | 25 |
| audio-accessories | Audio Accessories | Headset stands, cable hangers, mic boom arms, pop filters, shock mounts | 25 |

**Total target: 125 products (≥100)**

## Product Sourcing Plan

- **Primary source**: Shopify stores (Razer, SteelSeries, Corsair, Logitech G, HyperX, Glorious, Drop, Keychron, Ducky, NZXT, Elgato, Wooting, XPG, Pwnage, Mountain, Gamakay, Akko, Epomaker, YMDK, KPRepublic)
- **Backup**: webfetch from Amazon product pages
- **Rate limit**: 5s/request, 3 retries
- **Placeholder filtering**: Reject PhotoNotAvailable/placeholder/coming-soon images
- **Variant split**: Material + size separated, images rotated per variant
- **$3.99-$6.99 item**: Anti-slip rubber feet for keyboard (or thumb grip caps set)

## Design System

### Colors (Charcoal + Electric Green)
```
--bg: #0D0D0D (near-black charcoal)
--bg-secondary: #141414
--surface: #1A1A1A
--surface-elevated: #222222
--text: #E8E8E8
--text-secondary: #A0A0A0
--text-muted: #666666
--accent: #00FF88 (electric green)
--accent-hover: #00CC6E
--accent-bright: #4FFFA8
--accent-soft: #00FF8833
--accent-glow: rgba(0, 255, 136, 0.15)
--accent-glow-strong: rgba(0, 255, 136, 0.35)
--border: rgba(255, 255, 255, 0.08)
--border-light: rgba(255, 255, 255, 0.03)
--danger: #FF3B3B
--warning: #FFB800
```

### Fonts (not in 20 already used)
- **Display**: Chakra Petch (futuristic, angular, gaming feel)
- **Body**: Lexend (clean, readable, modern)

### Differentiation Statement

| Dimension | SITE-011 (latest) | SITE-012 |
|-----------|-------------------|----------|
| Colors | Cream + Navy + Brass | Charcoal + Electric Green |
| Fonts | Lora + Mulish | Chakra Petch + Lexend |
| Hero | Text-Driven | Full-width dynamic (animated grid + RGB glow) |
| Categories | Floating Tag Cloud | Grid Collage (asymmetric bento) |
| Products | List + Thumbnail | Asymmetric sizes (large feature + smaller cards) |
| Navigation | Standard sticky bar | Standard sticky bar (dark theme) |
| Animation | Liquid morph + magnetic | Scroll-driven 3D parallax + RGB pulse |
| Signature | Night Sky gradient strip | Cyberpunk grid + RGB glow trail |

### Anti-AI Pattern Checklist
1. ✅ No blue-purple gradient — using charcoal+electric green
2. ✅ No uniform card grids — asymmetric product layout
3. ✅ No centered-everything hero — left-aligned hero with animated background
4. ✅ No Inter font — using Chakra Petch + Lexend
5. ✅ No opacity:0.8 hover — RGB glow trail on hover
6. ✅ No box-shadow:0 4px 6px — using neon glow shadows
7. ✅ Not all sections same treatment — alternating dark/darker/light sections
8. ✅ No border-radius:12px on everything — mix of sharp corners (0px) and pill (999px)
9. ✅ No stock photos — all Shopify CDN product images
10. ✅ No AI default palette (warm beige+brass) — charcoal+electric green

## Homepage 8 Sections

1. **Hero** — Full-width dynamic. Animated cyberpunk grid background + RGB glow orbs. Left-aligned title "GEAR UP. GAME ON." Subtitle about competitive peripherals. CTA: "Shop All Gear" + "Browse Keycaps". Scroll indicator at bottom.
2. **Trust Bar** — 4 signals: Free US Shipping $75+ / 7-Day Returns / 50-65% Margins / Curated Pro Gear. Icons: Truck, RotateCcw, Percent, ShieldCheck.
3. **Category Grid Collage** — 5 categories in asymmetric bento layout (1 large + 4 smaller). Each with product image + name + hover glow.
4. **Featured Products** — 4 products in asymmetric sizes (1 large feature card + 3 smaller). Quick-add overlay + price + variant count.
5. **Guides** — 3 gear guides: "Choosing Your First Custom Keycaps" / "RGB Lighting Setup Guide" / "Mousepad Size: Does It Matter?" Reading time + hover effect.
6. **Brand Proof** — 3 signals: Brands carried (Razer/SteelSeries/Corsair/Logitech G) + Tech specs verified + Materials listed. Icon-based.
7. **Brand Story** — Dark section with cyberpunk grid. Text about curating competitive gear. Real product images as background.
8. **Newsletter** — Email signup with RGB glow border. "Join the Forge" heading.

## Technical Stack
- Next.js 15 + React 19 + Tailwind v4 + Zustand 5 + Framer Motion 11
- next/font/google (Chakra Petch + Lexend)
- Sticky header (dark theme)
- CartDrawer centered modal
- CookieBanner necessary-only
- Guest checkout (no login required for cart/checkout)
- 9 policy pages with physical address
- 6 SVG payment icon components
- No social media buttons
- cubic-bezier(0.32, 0.72, 0, 1) for all animations

## Market Compliance
- US-only shipping
- 7-day return window (config/site.ts returnsWindowDays)
- No Prop 65 required (no chemicals/food contact — but include for electronics safety)
- CCPA / CAN-SPAM / COPPA compliance
- Arbitration: JAMS + FAA + class action waiver

## Route Plan (30 routes)
/, /shop, /product/[id], /cart, /checkout, /search, /login, /register, /account, /about, /contact, /faq, /gear-guide, /privacy, /terms, /shipping, /returns, /refund, /warranty, /accessibility, /cookie-policy, /prop65, /api/products, /api/categories, /api/search, /api/auth/login, /api/auth/register, /api/auth/logout, /sitemap.xml, /robots.txt