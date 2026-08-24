import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Accessibility Statement — GameForge",
  description: "Accessibility statement for GameForge. WCAG 2.1 AA conformance, ADA compliance, and feedback mechanisms.",
};

export default function AccessibilityPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:py-16">
      <div className="mb-10 border-b border-[var(--border)] pb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">Legal</p>
        <h1 className="mt-2 text-4xl font-bold sm:text-5xl" style={{ fontFamily: "var(--font-display)" }}>
          Accessibility Statement
        </h1>
        <p className="mt-3 text-sm text-[var(--text-muted)]">
          Last updated: August 5, 2026 · {siteConfig.legal.companyName}, {siteConfig.legal.state}
        </p>
      </div>

      <article className="prose-legal">
        <section>
          <h2>1. Our Commitment to Accessibility</h2>
          <p>
            {siteConfig.name} is committed to making our gaming peripherals e-commerce website accessible to all
            users, including individuals with disabilities. We strive to ensure that our website conforms to the Web
            Content Accessibility Guidelines (WCAG) 2.1 Level AA, as established by the World Wide Web Consortium
            (W3C), and complies with applicable provisions of the Americans with Disabilities Act (ADA).
          </p>
          <p>
            We believe that every gamer deserves access to quality gaming accessories — from mechanical keyboards and
            custom keycaps to RGB lighting and controller grips — regardless of their abilities.
          </p>
        </section>

        <section>
          <h2>2. WCAG 2.1 AA Conformance</h2>
          <p>
            Our website is designed and developed to meet WCAG 2.1 Level AA success criteria, including:
          </p>
          <ul>
            <li><strong>Perceivable:</strong> Text alternatives for non-text content, captions for multimedia, content that is adaptable and distinguishable</li>
            <li><strong>Operable:</strong> Keyboard-accessible navigation, no time-limited content, no content that could cause seizures, navigable structure</li>
            <li><strong>Understandable:</strong> Readable text content, predictable page behavior, input assistance for forms</li>
            <li><strong>Robust:</strong> Compatible with assistive technologies including screen readers, voice control software, and switch devices</li>
          </ul>
        </section>

        <section>
          <h2>3. ADA Compliance</h2>
          <p>
            {siteConfig.name} is committed to compliance with Title III of the Americans with Disabilities Act (ADA)
            as it applies to digital accessibility. We continuously monitor our website for ADA compliance and work
            to remove barriers that may prevent individuals with disabilities from accessing our gaming peripherals
            store.
          </p>
        </section>

        <section>
          <h2>4. Accessibility Features</h2>
          <p>Our website includes the following accessibility features:</p>
          <ul>
            <li>Semantic HTML structure with proper heading hierarchy for screen reader navigation</li>
            <li>Keyboard navigation support for all interactive elements (browsing, searching, adding to cart, checkout)</li>
            <li>ARIA labels and roles where appropriate to enhance assistive technology compatibility</li>
            <li>Sufficient color contrast ratios (minimum 4.5:1 for normal text, 3:1 for large text) — our dark theme with #00FF88 accent provides strong contrast</li>
            <li>Focus indicators visible on all focusable elements</li>
            <li>Alt text for product images including gaming keyboards, mousepads, RGB lighting, and controller accessories</li>
            <li>Resizable text that remains functional up to 200% zoom</li>
            <li>No content that flashes more than 3 times per second (seizure prevention)</li>
            <li>Support for prefers-reduced-motion to disable animations and transitions</li>
          </ul>
        </section>

        <section>
          <h2>5. Known Limitations</h2>
          <p>
            While we strive for full accessibility, some areas of our website may have limitations:
          </p>
          <ul>
            <li>Some third-party embedded content (e.g., product review videos) may not be fully captioned</li>
            <li>Complex product comparison tables may require horizontal scrolling on small screens</li>
            <li>Some older archived blog posts about gaming peripheral guides may not meet current WCAG standards</li>
            <li>Interactive RGB lighting configurators may require mouse input for full functionality</li>
          </ul>
          <p>
            We are actively working to address these limitations and improve accessibility across all areas of our
            website.
          </p>
        </section>

        <section>
          <h2>6. Feedback Mechanism</h2>
          <p>
            We welcome your feedback on the accessibility of our website. If you encounter any accessibility barriers
            while shopping for gaming peripherals, please let us know:
          </p>
          <ul>
            <li><strong>Email:</strong> <a href={`mailto:${siteConfig.email}`} className="link-underline">{siteConfig.email}</a> — include &ldquo;Accessibility&rdquo; in the subject line</li>
            <li><strong>Phone:</strong> {siteConfig.phone}</li>
            <li>Describe the issue, the page URL, and the assistive technology you are using</li>
            <li>We will acknowledge your feedback within 2 business days and work to resolve the issue promptly</li>
          </ul>
          <p>
            If you need assistance placing an order for gaming accessories due to an accessibility issue, our customer
            support team will be happy to help you complete your purchase over the phone or via email.
          </p>
        </section>

        <section>
          <h2>7. Third-Party Content</h2>
          <p>
            Our website may link to third-party websites or embed third-party content (e.g., payment processors,
            shipping carrier tracking pages, social media). While we strive to work with accessible third-party
            partners, we cannot guarantee the accessibility of content controlled by third parties. We encourage
            third parties to adopt accessible design practices.
          </p>
        </section>

        <section>
          <h2>8. Continuous Improvement</h2>
          <p>
            Accessibility is an ongoing effort at {siteConfig.name}. We conduct regular accessibility audits, engage
            with users of assistive technologies, and update our website to address new WCAG guidelines as they
            evolve. Our development team integrates accessibility checks into our design and deployment processes.
          </p>
        </section>

        <div className="mt-12 border-t border-[var(--border)] pt-8">
          <p className="text-sm text-[var(--text-muted)]">
            {siteConfig.legal.companyName} · {siteConfig.address.street} · {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}
          </p>
        </div>
      </article>
    </div>
  );
}
