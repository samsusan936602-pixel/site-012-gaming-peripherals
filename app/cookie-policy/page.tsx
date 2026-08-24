import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Cookie Policy — GameForge",
  description: "Cookie policy for GameForge gaming peripherals. Necessary cookies only, no analytics tracking, CCPA compliance.",
};

export default function CookiePolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:py-16">
      <div className="mb-10 border-b border-[var(--border)] pb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">Legal</p>
        <h1 className="mt-2 text-4xl font-bold sm:text-5xl" style={{ fontFamily: "var(--font-display)" }}>
          Cookie Policy
        </h1>
        <p className="mt-3 text-sm text-[var(--text-muted)]">
          Last updated: August 5, 2026 · {siteConfig.legal.companyName}, {siteConfig.legal.state}
        </p>
      </div>

      <article className="prose-legal">
        <section>
          <h2>1. Overview</h2>
          <p>
            This Cookie Policy explains how {siteConfig.name} uses cookies and similar technologies on our gaming
            peripherals e-commerce website. Cookies are small text files placed on your device when you visit a
            website. They help the site function properly and can enhance your shopping experience.
          </p>
          <p>
            {siteConfig.name} uses only <strong>necessary cookies</strong>. We do not use analytics cookies,
            advertising cookies, or behavioral tracking cookies. Our commitment to privacy means we keep cookie usage
            to the absolute minimum required to operate our store.
          </p>
        </section>

        <section>
          <h2>2. What Are Cookies</h2>
          <p>
            Cookies are small data files stored on your computer or mobile device by websites you visit. They are
            widely used to make websites work efficiently and to provide information to site owners. Cookies allow
            websites to remember your actions and preferences over a period of time, so you don&apos;t have to re-enter
            them every time you visit.
          </p>
          <p>
            In addition to cookies, we may use <strong>local storage</strong> and <strong>session storage</strong> —
            browser-based storage mechanisms that serve similar purposes but do not send data back to the server.
          </p>
        </section>

        <section>
          <h2>3. Types of Cookies We Use</h2>
          <p>
            {siteConfig.name} uses only strictly necessary cookies. The table below lists all cookies used on our
            website:
          </p>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm" style={{ border: "1px solid var(--border)" }}>
              <thead>
                <tr style={{ background: "var(--surface)" }}>
                  <th className="border border-[var(--border)] p-3 text-left">Cookie Name</th>
                  <th className="border border-[var(--border)] p-3 text-left">Type</th>
                  <th className="border border-[var(--border)] p-3 text-left">Purpose</th>
                  <th className="border border-[var(--border)] p-3 text-left">Duration</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-[var(--border)] p-3">cart_id</td>
                  <td className="border border-[var(--border)] p-3">Necessary</td>
                  <td className="border border-[var(--border)] p-3">Stores shopping cart contents for gaming peripherals</td>
                  <td className="border border-[var(--border)] p-3">Session (deleted when browser closes)</td>
                </tr>
                <tr>
                  <td className="border border-[var(--border)] p-3">session_id</td>
                  <td className="border border-[var(--border)] p-3">Necessary</td>
                  <td className="border border-[var(--border)] p-3">Maintains user session for logged-in accounts</td>
                  <td className="border border-[var(--border)] p-3">Session (deleted when browser closes)</td>
                </tr>
                <tr>
                  <td className="border border-[var(--border)] p-3">csrf_token</td>
                  <td className="border border-[var(--border)] p-3">Necessary</td>
                  <td className="border border-[var(--border)] p-3">Prevents cross-site request forgery attacks during checkout</td>
                  <td className="border border-[var(--border)] p-3">Session (deleted when browser closes)</td>
                </tr>
                <tr>
                  <td className="border border-[var(--border)] p-3">cookie_consent</td>
                  <td className="border border-[var(--border)] p-3">Necessary</td>
                  <td className="border border-[var(--border)] p-3">Records your cookie banner preference</td>
                  <td className="border border-[var(--border)] p-3">180 days</td>
                </tr>
                <tr>
                  <td className="border border-[var(--border)] p-3">pref_theme</td>
                  <td className="border border-[var(--border)] p-3">Necessary</td>
                  <td className="border border-[var(--border)] p-3">Stores dark mode display preference (site is dark-only)</td>
                  <td className="border border-[var(--border)] p-3">365 days</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2>4. Cookies We Do NOT Use</h2>
          <p>
            {siteConfig.name} does <strong>not</strong> use the following types of cookies or tracking technologies:
          </p>
          <ul>
            <li><strong>Analytics cookies:</strong> We do not use Google Analytics, Mixpanel, or any other analytics platform</li>
            <li><strong>Advertising cookies:</strong> We do not use Google Ads, Facebook Pixel, or any advertising tracker</li>
            <li><strong>Behavioral tracking cookies:</strong> We do not track your browsing behavior across other websites</li>
            <li><strong>Social media cookies:</strong> We do not embed social media widgets that set tracking cookies</li>
            <li><strong>Third-party cookies:</strong> All cookies on our site are first-party cookies set by {siteConfig.name}</li>
          </ul>
        </section>

        <section>
          <h2>5. Managing Cookies</h2>
          <p>
            Since we only use strictly necessary cookies, disabling them will affect the functionality of our gaming
            peripherals store. Specifically:
          </p>
          <ul>
            <li>Disabling <code>cart_id</code> will prevent you from adding items to your shopping cart</li>
            <li>Disabling <code>session_id</code> will prevent you from logging into your account</li>
            <li>Disabling <code>csrf_token</code> may prevent you from completing checkout</li>
            <li>Disabling <code>cookie_consent</code> will re-display the cookie banner on each visit</li>
          </ul>
          <p>
            You can control and delete cookies through your browser settings. Each browser has different procedures
            for managing cookies — refer to your browser&apos;s help documentation for instructions.
          </p>
        </section>

        <section>
          <h2>6. CCPA and Cookie Data</h2>
          <p>
            Under the California Consumer Privacy Act (CCPA), cookie identifiers may constitute &ldquo;personal
            information.&rdquo; Because {siteConfig.name} only uses necessary cookies for site functionality and does
            not sell or share cookie data with third parties, no &ldquo;sale&rdquo; or &ldquo;share&rdquo; of cookie
            data occurs. For more information about your CCPA rights, see our{" "}
            <a href="/privacy" className="link-underline">Privacy Policy</a>.
          </p>
        </section>

        <section>
          <h2>7. Cookie Banner</h2>
          <p>
            When you first visit our website, a cookie banner appears informing you that we use only necessary
            cookies. By continuing to use the site, you consent to the use of these necessary cookies. Since we do
            not use optional cookies (analytics, advertising), there is no opt-in or opt-out choice to make — all
            cookies on our site are required for basic functionality.
          </p>
        </section>

        <section>
          <h2>8. Changes to This Cookie Policy</h2>
          <p>
            If we change our cookie practices in the future, we will update this policy and post the revised version
            on this page with an updated &ldquo;Last updated&rdquo; date. If we begin using optional cookies, we will
            provide a clear opt-in mechanism and update this policy accordingly.
          </p>
        </section>

        <section>
          <h2>9. Contact Us</h2>
          <p>
            For questions about our Cookie Policy, please contact us:
          </p>
          <ul>
            <li><strong>Email:</strong> <a href={`mailto:${siteConfig.email}`} className="link-underline">{siteConfig.email}</a></li>
            <li><strong>Phone:</strong> {siteConfig.phone}</li>
            <li><strong>Mail:</strong> {siteConfig.legal.companyName}, {siteConfig.address.street}, {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}</li>
          </ul>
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
