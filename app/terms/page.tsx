import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms of Service — GameForge",
  description: "Terms of Service for GameForge gaming peripherals e-commerce store. Arbitration, liability, UGC, and more.",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:py-16">
      <div className="mb-10 border-b border-[var(--border)] pb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">Legal</p>
        <h1 className="mt-2 text-4xl font-bold sm:text-5xl" style={{ fontFamily: "var(--font-display)" }}>
          Terms of Service
        </h1>
        <p className="mt-3 text-sm text-[var(--text-muted)]">
          Last updated: August 5, 2026 · {siteConfig.legal.companyName}, {siteConfig.legal.state}
        </p>
      </div>

      <article className="prose-legal">
        <section>
          <h2>1. Acceptance of Terms</h2>
          <p>
            By accessing or using the {siteConfig.name} website located at {siteConfig.url} and purchasing gaming
            peripherals from us, you agree to be bound by these Terms of Service (&ldquo;Terms&rdquo;). If you do not
            agree to these Terms, you may not access our website or purchase products from us. These Terms apply to all
            visitors, users, and customers of our website.
          </p>
        </section>

        <section>
          <h2>2. Eligibility</h2>
          <p>
            You must be at least 18 years of age and legally capable of entering into binding contracts to use our
            services. By placing an order, you represent and warrant that you meet these eligibility requirements.
            If you are purchasing gaming accessories on behalf of a business or organization, you represent that you
            have the authority to bind that entity to these Terms.
          </p>
        </section>

        <section>
          <h2>3. Definitions</h2>
          <ul>
            <li><strong>&ldquo;Site&rdquo;</strong> refers to the {siteConfig.name} website at {siteConfig.url}</li>
            <li><strong>&ldquo;Products&rdquo;</strong> refers to gaming peripherals sold on the Site, including mechanical keyboards, custom keycaps, mousepads, RGB lighting, controller grips, headset stands, and streaming microphones</li>
            <li><strong>&ldquo;Order&rdquo;</strong> refers to a request to purchase Products submitted through the Site</li>
            <li><strong>&ldquo;User&rdquo; or &ldquo;you&rdquo;</strong> refers to any individual who visits or uses the Site</li>
            <li><strong>&ldquo;We&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;</strong> refers to {siteConfig.legal.companyName}</li>
          </ul>
        </section>

        <section>
          <h2>4. Products and Pricing</h2>
          <p>
            All gaming peripherals are displayed on the Site with descriptions, specifications, and images intended to
            be as accurate as possible. However, we do not warrant that product descriptions, images, or other content
            on the Site are accurate, complete, reliable, current, or error-free. RGB lighting effects, keycap colors,
            and product dimensions may vary slightly from on-screen representations due to monitor calibration and
            manufacturing tolerances.
          </p>
          <ul>
            <li>All prices are displayed in US Dollars (USD) and are subject to change without notice</li>
            <li>We reserve the right to limit order quantities, especially for limited-edition keycap sets and artisan products</li>
            <li>Product availability is subject to change without notice</li>
            <li>Prices displayed at checkout are final and supersede any previously displayed prices</li>
            <li>We are not responsible for pricing or typographical errors on the Site</li>
          </ul>
        </section>

        <section>
          <h2>5. Orders and Payment</h2>
          <p>
            By placing an order, you make an offer to purchase the selected gaming peripherals. We reserve the right
            to accept or decline any order at our discretion. If we decline your order, we will refund any payment
            already collected. Payment must be received and verified before we ship your order.
          </p>
          <ul>
            <li>We accept major credit cards (Visa, Mastercard, American Express, Discover), PayPal, and Apple Pay</li>
            <li>All payments are processed securely through PCI-compliant payment processors</li>
            <li>We do not store your full credit card information on our servers</li>
            <li>By submitting payment, you authorize us to charge the designated payment method for the total order amount including shipping and applicable taxes</li>
          </ul>
        </section>

        <section>
          <h2>6. Shipping</h2>
          <p>
            We ship gaming peripherals to addresses within the United States only. For detailed shipping information,
            including processing times, shipping methods, and delivery estimates, please see our{" "}
            <a href="/shipping" className="link-underline">Shipping Policy</a>. By placing an order, you agree to the
            terms of our Shipping Policy.
          </p>
        </section>

        <section>
          <h2>7. Returns and Refunds</h2>
          <p>
            We offer a {siteConfig.returnsWindowDays}-day return window for gaming peripherals. For complete details
            on returns, exchanges, and refunds, please see our{" "}
            <a href="/returns" className="link-underline">Returns Policy</a> and{" "}
            <a href="/refund" className="link-underline">Refund Policy</a>. By placing an order, you agree to the terms
            of these policies.
          </p>
        </section>

        <section>
          <h2>8. Warranty</h2>
          <p>
            Gaming peripherals sold by {siteConfig.name} are covered by our warranty. Most products include a 1-year
            manufacturer warranty, and accessories include a 30-day warranty. For full warranty terms, see our{" "}
            <a href="/warranty" className="link-underline">Warranty Policy</a>.
          </p>
        </section>

        <section>
          <h2>9. User-Generated Content</h2>
          <p>
            You may submit reviews, ratings, photos, and other content related to gaming peripherals on our Site.
            By submitting User-Generated Content (&ldquo;UGC&rdquo;), you grant {siteConfig.name} a non-exclusive,
            royalty-free, worldwide, perpetual, irrevocable, sublicensable, and transferable license to use, reproduce,
            modify, distribute, and display that content in connection with our business.
          </p>
          <ul>
            <li>You represent that you own or have the rights to all UGC you submit</li>
            <li>You may not submit UGC that is defamatory, obscene, infringing, or otherwise unlawful</li>
            <li>We reserve the right to remove or edit any UGC at our discretion without notice</li>
            <li>You are solely responsible for the UGC you submit and any consequences arising from it</li>
            <li>We do not endorse and are not responsible for the accuracy of any UGC on our Site</li>
          </ul>
        </section>

        <section>
          <h2>10. Intellectual Property</h2>
          <p>
            All content on the Site, including the {siteConfig.name} name, logo, product descriptions, images, website
            design, graphics, text, and software, is our property or licensed to us and is protected by United States
            intellectual property laws. You may not reproduce, distribute, modify, or create derivative works from any
            content on the Site without our prior written consent.
          </p>
          <p>
            The {siteConfig.name} name and logo are trademarks of {siteConfig.legal.companyName}. All other trademarks,
            service marks, and trade names appearing on the Site are the property of their respective owners.
          </p>
        </section>

        <section>
          <h2>11. Prohibited Conduct</h2>
          <p>You agree not to:</p>
          <ul>
            <li>Use the Site for any unlawful purpose or in violation of any local, state, or federal law</li>
            <li>Attempt to gain unauthorized access to any portion of the Site, other accounts, or computer systems</li>
            <li>Use bots, scrapers, or automated tools to extract data from the Site without our consent</li>
            <li>Interfere with or disrupt the Site, servers, or networks connected to the Site</li>
            <li>Submit false or misleading information when placing an order</li>
            <li>Resell products purchased from us without our prior written authorization</li>
            <li>Use the Site to send unsolicited commercial communications</li>
          </ul>
        </section>

        <section>
          <h2>12. Accounts</h2>
          <p>
            You may create an account to track orders, save shipping addresses, and receive personalized product
            recommendations. You are responsible for maintaining the confidentiality of your account credentials and
            for all activities that occur under your account. Notify us immediately of any unauthorized use of your
            account by emailing {siteConfig.email}.
          </p>
        </section>

        <section>
          <h2>13. Limitation of Liability</h2>
          <p>
            To the maximum extent permitted by law, {siteConfig.name} and its officers, directors, employees, and
            affiliates shall not be liable for any indirect, incidental, special, consequential, or punitive damages,
            including but not limited to loss of profits, data, or goodwill, arising out of or related to your use of
            the Site, your purchase of gaming peripherals, or any products or services obtained from us.
          </p>
          <p>
            Our total aggregate liability arising out of or related to these Terms or your purchase of products shall
            not exceed the total amount you paid to us for the specific product(s) giving rise to the claim. This
            limitation applies to all causes of action, whether based on contract, tort, strict liability, or any other
            legal theory.
          </p>
        </section>

        <section>
          <h2>14. Disclaimer of Warranties</h2>
          <p>
            The Site and all gaming peripherals are provided &ldquo;AS IS&rdquo; and &ldquo;AS AVAILABLE&rdquo; without
            warranties of any kind, either express or implied, including but not limited to implied warranties of
            merchantability, fitness for a particular purpose, or non-infringement. We do not warrant that the Site
            will be uninterrupted, error-free, or free of harmful components. RGB lighting effects, switch actuation
            feel, and product longevity may vary based on usage and environmental conditions.
          </p>
        </section>

        <section>
          <h2>15. Indemnification</h2>
          <p>
            You agree to indemnify, defend, and hold harmless {siteConfig.name} and its officers, directors, employees,
            and affiliates from and against any claims, damages, losses, liabilities, costs, and expenses, including
            reasonable attorney fees, arising out of your use of the Site, your violation of these Terms, your
            infringement of any third-party rights, or your User-Generated Content.
          </p>
        </section>

        <section>
          <h2>16. Force Majeure</h2>
          <p>
            {siteConfig.name} shall not be liable for any failure or delay in performing its obligations under these
            Terms where such failure or delay is caused by events beyond our reasonable control, including but not
            limited to acts of God, natural disasters, pandemics, war, terrorism, civil unrest, labor disputes, supply
            chain disruptions, component shortages (including semiconductor or switch shortages affecting keyboard
            production), government actions, or failures of internet, telecommunications, or hosting infrastructure.
          </p>
        </section>

        <section>
          <h2>17. Governing Law</h2>
          <p>
            These Terms and any dispute arising out of or related to them shall be governed by and construed in
            accordance with the laws of the {siteConfig.legal.governingLaw}, without regard to its conflict of law
            principles. You and {siteConfig.name} agree to submit to the personal jurisdiction of the courts located
            in {siteConfig.legal.state} for any disputes not subject to arbitration as described below.
          </p>
        </section>

        <section>
          <h2>18. Dispute Resolution — Arbitration</h2>
          <p>
            <strong>Binding Arbitration:</strong> Any dispute, claim, or controversy arising out of or relating to
            these Terms, the Site, or the gaming peripherals purchased from us, including but not limited to
            product defects, warranty claims, and billing disputes, shall be resolved by binding arbitration
            administered by the Judicial Arbitration and Mediation Services, Inc. (&ldquo;JAMS&rdquo;) under its
            Streamlined Arbitration Rules and Procedures then in effect, except as otherwise provided herein.
          </p>
          <p>
            <strong>Federal Arbitration Act:</strong> This arbitration agreement shall be governed by and enforceable
            under the Federal Arbitration Act (9 U.S.C. &sect;&sect; 1-16) and the rules of JAMS. The arbitrator shall
            be a retired judge or attorney with at least 10 years of experience in commercial/consumer matters.
          </p>
          <p>
            The arbitration shall take place in {siteConfig.legal.state}. The arbitrator shall apply the substantive
            law of the {siteConfig.legal.governingLaw}. The arbitrator&apos;s award shall be final and binding, and
            judgment may be entered on it in any court of competent jurisdiction.
          </p>
          <p>
            You may initiate arbitration by sending a written demand to {siteConfig.email} or to our physical address
            listed below. The demand must include your name, contact information, the nature of the dispute, and the
            relief sought.
          </p>
        </section>

        <section>
          <h2>19. Class Action Waiver</h2>
          <p>
            You and {siteConfig.name} agree that each may bring claims against the other only on an individual basis
            and not as a plaintiff or class member in any purported class, consolidated, or representative action.
            The arbitrator may not consolidate more than one person&apos;s claims and may not otherwise preside over
            any form of a representative or class proceeding. The award of the arbitrator shall be limited to the
            individual claims of the parties before the arbitrator.
          </p>
        </section>

        <section>
          <h2>20. Opt-Out of Arbitration</h2>
          <p>
            You may opt out of this arbitration agreement by sending a written notice to {siteConfig.email} or to our
            physical address listed below within 30 days of your first purchase from {siteConfig.name}. The notice
            must include your name, address, phone number, email address, and a clear statement that you wish to opt
            out of the arbitration agreement. If you opt out, disputes will be resolved in the courts of
            {siteConfig.legal.state} as described in Section 17.
          </p>
        </section>

        <section>
          <h2>21. Small Claims Court</h2>
          <p>
            Notwithstanding the arbitration provisions above, either you or {siteConfig.name} may bring an action in
            small claims court in the county where you reside or in {siteConfig.legal.state}, provided the action is
            within the jurisdiction of the small claims court and the amount in controversy is within the small claims
            limit.
          </p>
        </section>

        <section>
          <h2>22. Severability</h2>
          <p>
            If any provision of these Terms is found to be unenforceable, invalid, or illegal by a court or
            arbitrator, that provision shall be severed from these Terms and the remaining provisions shall continue
            in full force and effect. The invalidity of any provision shall not affect the validity of any other
            provision.
          </p>
        </section>

        <section>
          <h2>23. Waiver</h2>
          <p>
            The failure of {siteConfig.name} to enforce any right or provision of these Terms shall not constitute a
            waiver of that right or provision. No waiver shall be effective unless in writing and signed by an
            authorized representative of {siteConfig.name}. A waiver on one occasion shall not be construed as a
            waiver of any right on any future occasion.
          </p>
        </section>

        <section>
          <h2>24. Entire Agreement</h2>
          <p>
            These Terms, together with our Privacy Policy, Shipping Policy, Returns Policy, Refund Policy, Warranty
            Policy, Cookie Policy, and any other policies referenced herein, constitute the entire and exclusive
            agreement between you and {siteConfig.name} with respect to the Site and your purchase of gaming
            peripherals. These Terms supersede all prior or contemporaneous communications, proposals, and
            agreements, whether oral or written.
          </p>
        </section>

        <section>
          <h2>25. Survival</h2>
          <p>
            All provisions which by their nature should survive the termination of these Terms shall survive,
            including but not limited to ownership provisions, warranty disclaimers, indemnity, and limitations of
            liability. If any provision does not survive, the arbitrator or court shall modify it to the minimum
            extent necessary to make it enforceable and the remaining Terms shall continue in full force.
          </p>
        </section>

        <section>
          <h2>26. Assignment</h2>
          <p>
            You may not assign, transfer, or delegate these Terms or your rights and obligations hereunder without
            our prior written consent. {siteConfig.name} may assign, transfer, or delegate these Terms and its rights
            and obligations in connection with a merger, acquisition, reorganization, or sale of all or substantially
            all of its assets. Any attempted assignment in violation of this section shall be null and void.
          </p>
        </section>

        <section>
          <h2>27. Privacy</h2>
          <p>
            Your use of the Site and the collection, use, and disclosure of your personal information is governed by
            our{" "}
            <a href="/privacy" className="link-underline">Privacy Policy</a>, which is incorporated into these Terms
            by reference.
          </p>
        </section>

        <section>
          <h2>28. Changes to Terms</h2>
          <p>
            We reserve the right to modify these Terms at any time. If we make material changes, we will post the
            updated Terms on this page with a revised &ldquo;Last updated&rdquo; date. Your continued use of the Site
            or placement of orders after any changes constitutes acceptance of the revised Terms.
          </p>
        </section>

        <section>
          <h2>29. Contact</h2>
          <p>
            If you have any questions or concerns about these Terms of Service, please contact us:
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
