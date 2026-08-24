**Comparison Target**

- Source visual truth: `public/images/marketing/gameforge-loadout-hero.png` (1672 × 941 px), the user-selected peripheral-desk campaign image.
- Supporting campaign asset: `public/images/marketing/gameforge-forge-story.png` (1672 × 941 px).
- Desktop implementation screenshot: `output/playwright/home-desktop-hero.png` (1440 × 900 px; CSS viewport 1440 × 900; device scale factor 1).
- Mobile implementation screenshot: `output/playwright/home-mobile-hero.png` (390 × 844 px; CSS viewport 390 × 844; device scale factor 1).
- Focused payment-region screenshot: `output/playwright/home-desktop-footer-payment.png` (1440 × 900 px; CSS viewport 1440 × 900; device scale factor 1).
- Full-view comparison evidence: `output/playwright/hero-source-vs-render.png`. The source and desktop capture were normalized into equal 1280 × 720 panels solely for side-by-side visual review; no source art was altered in the product.
- State: initial homepage, authenticated state not required, dark theme, no cart items. The desktop capture retains the necessary-only cookie banner; it is treated as an intentional first-visit state.

**Findings**

- No actionable P0/P1/P2 differences remain.
- [P3] Desktop QA screenshots retain the necessary-cookie notice during the first-visit state.
  Location: bottom edge of the first-view desktop capture.
  Evidence: the notice is intentionally necessary-only and includes its required single acknowledgement control; the selected hero remains fully readable above it.
  Impact: no loss of CTA or visual hierarchy; this is expected first-visit behavior.
  Fix: none required.

**Required Fidelity Surfaces**

- Fonts and typography: Chakra Petch display typography remains high-contrast and correctly layered on the charcoal safe area; Lexend body text remains readable at desktop and 390 px mobile widths.
- Spacing and layout rhythm: the desktop crop preserves the left-side copy field and right-side peripheral composition; the mobile crop maintains the keyboard, microphone, and green lighting while the header collapses to a Menu control.
- Colors and visual tokens: the campaign uses the established charcoal background and Electric Green accent; overlays keep the real image visible without compromising text contrast.
- Image quality and asset fidelity: the selected 1672 × 941 product-category lifestyle image is used as a local marketing asset only. The supporting image is also marketing-only. Real catalog images remain Shopify CDN product photography.
- Copy and content: existing GameForge headline, CTAs, product-category statement, and 7-day returns messaging are retained and coherent.
- Icons: payment marks use maintained `react-icons/si` brand assets in a consistent card system. The focused footer capture shows all six marks aligned, legible, and visually balanced.
- Accessibility and responsiveness: the mobile screenshot shows a reachable Menu control and readable CTA pair; both `PaymentIcons` and individual marks have accessible labels. The final mobile Playwright session reported 0 console errors and 0 warnings.

**Comparison History**

- Iteration 1 (desktop): the source and rendered page were captured. Two implementation issues appeared in the development console: local marketing assets returned a loader URL without width semantics, and three `fill` guide-card images lacked positioned frames.
- Fixes: `lib/shopify-image-loader.ts` now preserves a relative local URL while carrying a width parameter; the guide-card image frame in `app/page.tsx` is now `relative`.
- Iteration 2 (mobile): captured `home-mobile-hero.png` at 390 × 844 after the fixes. Header, copy, CTAs, and hero crop are intact; console result was 0 errors and 0 warnings.
- Iteration 3 (desktop/footer): reviewed `home-desktop-hero.png`, `home-desktop-footer-payment.png`, and the combined source/render artifact. The image composition, copy contrast, and payment-mark density match the intended campaign direction. A development-only `Invalid or unexpected token` occurred in a later desktop session while Next.js repeatedly refreshed from Playwright artifact writes; it did not reproduce in the clean mobile implementation session and the production build succeeds.

**Open Questions**

- None.

**Implementation Checklist**

1. Preserve generated campaign images for marketing surfaces only; do not use them for catalog products.
2. Preserve the official-brand payment icon component rather than reintroducing hand-drawn SVG marks.
3. Keep the image-loader local-width behavior when adding future local marketing media.

**Follow-up Polish**

- [P3] Convert the two campaign PNGs to an appropriately measured WebP/AVIF format after a production image-budget review.

final result: passed
