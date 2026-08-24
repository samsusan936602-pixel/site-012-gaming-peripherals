import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy — GameForge",
  description: "How GameForge collects, uses, and protects your personal information. CCPA, CPRA, COPPA, CAN-SPAM, and data breach notification details.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:py-16">
      <div className="mb-10 border-b border-[var(--border)] pb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">Legal</p>
        <h1 className="mt-2 text-4xl font-bold sm:text-5xl" style={{ fontFamily: "var(--font-display)" }}>
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-[var(--text-muted)]">
          Last updated: August 5, 2026 · {siteConfig.legal.companyName}, {siteConfig.legal.state}
        </p>
      </div>

      <article className="prose-legal">
        <section>
          <h2>1. Information We Collect</h2>
          <p>
            {siteConfig.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;) operates a direct-to-consumer
            e-commerce store selling gaming peripherals including mechanical keyboards, custom keycaps, mousepads,
            RGB lighting kits, controller grips, headset stands, and streaming microphones. We collect information you
            provide directly to us and information collected automatically when you visit our website.
          </p>
          <p><strong>Personal information you provide:</strong></p>
          <ul>
            <li>Name, email address, shipping address, and phone number when you place an order for gaming accessories</li>
            <li>Account credentials (email and password) if you create a GameForge account</li>
            <li>Product reviews and ratings you submit for keyboards, controllers, or other peripherals</li>
            <li>Communications with our customer support team (emails, chat transcripts, phone records)</li>
            <li>Warranty claim information including product serial numbers and purchase details</li>
          </ul>
          <p><strong>Information collected automatically:</strong></p>
          <ul>
            <li>IP address, browser type, device identifiers, and operating system</li>
            <li>Pages visited, time spent on pages, and clickstream data</li>
            <li>Referring URLs and search terms used to find our store</li>
            <li>Cart contents and browsing behavior within our product catalog</li>
          </ul>
        </section>

        <section>
          <h2>2. How We Use Your Information</h2>
          <p>We use your personal information for the following purposes:</p>
          <ul>
            <li>Processing and fulfilling orders for gaming peripherals, including shipping and delivery</li>
            <li>Sending order confirmations, shipping notifications, and delivery updates</li>
            <li>Providing customer support and processing warranty claims for defective products</li>
            <li>Managing returns and exchanges within the {siteConfig.returnsWindowDays}-day return window</li>
            <li>Sending promotional emails about new keyboard drops, RGB lighting collections, and sales (you may opt out at any time)</li>
            <li>Detecting and preventing fraud, unauthorized transactions, and chargebacks</li>
            <li>Improving our website, product offerings, and overall shopping experience</li>
            <li>Complying with our legal and regulatory obligations under federal and state law</li>
          </ul>
        </section>

        <section>
          <h2>3. Legal Basis for Processing (Applicable to California Residents)</h2>
          <p>
            Under the California Consumer Privacy Act (CCPA) as amended by the California Privacy Rights Act (CPRA),
            we process your personal information for the following business and commercial purposes:
          </p>
          <ul>
            <li>Providing our gaming peripherals and services to you (contractual necessity)</li>
            <li>Complying with legal obligations including tax, shipping, and consumer protection laws</li>
            <li>Protecting our legitimate business interests in fraud prevention and security</li>
            <li>Marketing our products with your consent (you may opt out at any time)</li>
          </ul>
        </section>

        <section>
          <h2>4. Information Sharing and Third-Party Processors</h2>
          <p>
            We do not sell your personal information. We share your information with the following categories of
            third-party service providers who help us operate our gaming peripherals business:
          </p>
          <ul>
            <li><strong>Payment processors</strong> (Stripe, PayPal) — process credit card and digital wallet transactions</li>
            <li><strong>Shipping carriers</strong> (USPS, UPS, FedEx) — deliver orders to your address</li>
            <li><strong>Fulfillment partners</strong> — warehouse and ship gaming keyboards, mousepads, and other products</li>
            <li><strong>Email service providers</strong> — send transactional and marketing emails on our behalf</li>
            <li><strong>Customer support platforms</strong> — manage support tickets and live chat</li>
            <li><strong>Cloud hosting providers</strong> — host our website and store product data</li>
          </ul>
          <p>
            We require all third-party processors to maintain appropriate security safeguards and limit their use of
            your data to the services they provide to us. We do not share your personal information with any third party
            for their own marketing purposes.
          </p>
        </section>

        <section>
          <h2>5. Data Retention</h2>
          <p>
            We retain your personal information for as long as your account is active or as needed to provide our
            services. Order and transaction records are retained for a minimum of seven (7) years for tax and
            accounting purposes. Customer support communications are retained for three (3) years. Product reviews are
            retained indefinitely unless you request deletion. You may request deletion of your account and associated
            data at any time by contacting us at {siteConfig.email}.
          </p>
        </section>

        <section>
          <h2>6. Data Security and PCI Compliance</h2>
          <p>
            We implement industry-standard security measures to protect your personal information, including:
          </p>
          <ul>
            <li>SSL/TLS encryption for all data transmitted between your browser and our servers</li>
            <li>PCI DSS compliance — we do not store full credit card numbers on our servers; all payment data is tokenized and processed by our PCI-compliant payment processors (Stripe, PayPal)</li>
            <li>Regular security assessments and vulnerability scanning of our e-commerce platform</li>
            <li>Access controls limiting internal access to personal data on a need-to-know basis</li>
            <li>Secure data centers with physical and environmental security controls</li>
          </ul>
          <p>
            Despite these measures, no method of transmission over the Internet or electronic storage is 100% secure.
            We cannot guarantee absolute data security.
          </p>
        </section>

        <section>
          <h2>7. Data Breach Notification</h2>
          <p>
            In the event of a data breach affecting your personal information, {siteConfig.name} will notify affected
            consumers without unreasonable delay and in no event later than seventy-two (72) hours after becoming aware
            of the breach, in accordance with applicable state data breach notification laws. Notifications will be
            sent via email to the address on file and may include:
          </p>
          <ul>
            <li>A description of what happened and the types of personal information involved</li>
            <li>Steps you can take to protect yourself from potential harm</li>
            <li>A description of what we are doing to investigate and mitigate the breach</li>
            <li>Contact information for our data protection team for further inquiries</li>
          </ul>
          <p>
            We will also notify the appropriate state regulatory authorities as required by law, including the
            California Attorney General if the breach affects more than 500 California residents.
          </p>
        </section>

        <section>
          <h2>8. California Consumer Privacy Act (CCPA) and CPRA Rights</h2>
          <p>
            If you are a California resident, you have the following rights under the CCPA as amended by the CPRA:
          </p>
          <ul>
            <li><strong>Right to Know:</strong> Request the categories and specific pieces of personal information we collect, the sources, and the business or commercial purpose for collecting it</li>
            <li><strong>Right to Delete:</strong> Request that we delete personal information we have collected from you, subject to certain exceptions</li>
            <li><strong>Right to Correct:</strong> Request correction of inaccurate personal information (CPRA)</li>
            <li><strong>Right to Data Portability:</strong> Receive a copy of your personal information in a portable, easily usable format (CPRA)</li>
            <li><strong>Right to Opt Out of Sale or Sharing:</strong> Request that we not sell or share your personal information (see Section 9 below)</li>
            <li><strong>Right to Limit Use of Sensitive Personal Information:</strong> Request that we limit use of sensitive PI to purposes necessary to provide the service (CPRA)</li>
            <li><strong>Right to Non-Discrimination:</strong> We will not discriminate against you for exercising your privacy rights</li>
          </ul>
          <p>
            To exercise any of these rights, submit a verifiable consumer request by emailing us at {siteConfig.email}
            or calling {siteConfig.phone}. We will verify your identity before processing your request and respond
            within 45 days, with a possible 45-day extension where reasonably necessary.
          </p>
        </section>

        <section id="ccpa">
          <h2>9. Do Not Sell or Share My Personal Information</h2>
          <p>
            Under the CCPA, &ldquo;sale&rdquo; is defined broadly to include any disclosure of personal information to a
            third party for monetary or other valuable consideration. &ldquo;Sharing&rdquo; under the CPRA includes
            making personal information available to third parties for cross-context behavioral advertising.
          </p>
          <p>
            <strong>{siteConfig.name} does not sell your personal information.</strong> We do not share your personal
            information with third parties for cross-context behavioral advertising. We do not engage in any practices
            that would constitute a &ldquo;sale&rdquo; or &ldquo;share&rdquo; of personal information as defined by
            California law.
          </p>
          <p>
            If our practices change in the future, we will provide a clear &ldquo;Do Not Sell or Share My Personal
            Information&rdquo; link on our homepage and honor all opt-out requests. You may also submit an opt-out
            request by emailing {siteConfig.email}.
          </p>
        </section>

        <section>
          <h2>10. Children&apos;s Online Privacy Protection (COPPA)</h2>
          <p>
            Our website and services are not directed to children under 13 years of age. We do not knowingly collect
            personal information from children under 13 in compliance with the Children&apos;s Online Privacy Protection
            Act (COPPA). If we become aware that we have inadvertently collected personal information from a child
            under 13, we will take steps to delete such information promptly. If you believe we have collected
            information from a child under 13, please contact us at {siteConfig.email}.
          </p>
        </section>

        <section>
          <h2>11. CAN-SPAM Act Compliance</h2>
          <p>
            We comply with the CAN-SPAM Act in our email marketing practices. All promotional emails include:
          </p>
          <ul>
            <li>A clear identification that the message is an advertisement or solicitation</li>
            <li>A valid physical postal address ({siteConfig.address.street}, {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip})</li>
            <li>A clear and conspicuous unsubscribe link in every marketing email</li>
            <li>A valid reply-to email address monitored by a real person</li>
          </ul>
          <p>
            We process all unsubscribe requests within 10 business days. You may unsubscribe from marketing emails at
            any time by clicking the unsubscribe link in any email or contacting {siteConfig.email}.
          </p>
        </section>

        <section>
          <h2>12. Do Not Track Signals</h2>
          <p>
            Some browsers offer a &ldquo;Do Not Track&rdquo; (DNT) signal that indicates a user&apos;s preference to
            opt out of online tracking. {siteConfig.name} currently does not respond to DNT signals because there is no
            industry consensus on what DNT means or how it should be implemented. However, we do not use tracking
            cookies for behavioral advertising. We will update this policy if and when we implement DNT response
            mechanisms.
          </p>
        </section>

        <section>
          <h2>13. Cookies and Tracking Technologies</h2>
          <p>
            We use only essential cookies necessary for the operation of our website, including shopping cart
            functionality, user authentication, and security. We do not use third-party advertising cookies or
            behavioral tracking cookies. For more information, please see our{" "}
            <a href="/cookie-policy" className="link-underline">Cookie Policy</a>.
          </p>
        </section>

        <section>
          <h2>14. Your Privacy Choices</h2>
          <p>
            You have the following choices regarding your personal information:
          </p>
          <ul>
            <li><strong>Opt out of marketing emails:</strong> Click unsubscribe in any marketing email or contact {siteConfig.email}</li>
            <li><strong>Disable cookies:</strong> Adjust your browser settings to refuse cookies (may affect site functionality)</li>
            <li><strong>Request data access or deletion:</strong> Email {siteConfig.email} with your request</li>
            <li><strong>Browser privacy settings:</strong> Use private browsing or incognito mode to limit data collection</li>
          </ul>
        </section>

        <section>
          <h2>15. International Users</h2>
          <p>
            {siteConfig.name} is a United States-based company and our services are offered exclusively to customers
            with shipping addresses within the United States. We do not intentionally market to or ship to
            international addresses. If you access our website from outside the United States, your information will
            be transferred to and processed in the United States.
          </p>
        </section>

        <section>
          <h2>16. Changes to This Privacy Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. If we make material changes, we will notify you by
            posting the updated policy on this page with a revised &ldquo;Last updated&rdquo; date. We encourage you to
            review this page periodically. Your continued use of our website after any changes constitutes acceptance
            of the updated policy.
          </p>
        </section>

        <section>
          <h2>17. Contact Us</h2>
          <p>
            If you have any questions, concerns, or requests regarding this Privacy Policy or your personal
            information, please contact us:
          </p>
          <ul>
            <li><strong>Email:</strong> <a href={`mailto:${siteConfig.email}`} className="link-underline">{siteConfig.email}</a></li>
            <li><strong>Phone:</strong> {siteConfig.phone}</li>
            <li><strong>Mail:</strong> {siteConfig.name}, {siteConfig.address.street}, {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}</li>
          </ul>
        </section>

        <section>
          <h2>18. Definitions</h2>
          <ul>
            <li><strong>Personal Information:</strong> Information that identifies, relates to, or can reasonably be linked to a particular consumer or household</li>
            <li><strong>Sensitive Personal Information:</strong> Includes government ID numbers, financial account information, precise geolocation, and biometric data (CPRA)</li>
            <li><strong>Sale:</strong> The disclosure of personal information to a third party for monetary or other valuable consideration</li>
            <li><strong>Share:</strong> Making personal information available to third parties for cross-context behavioral advertising (CPRA)</li>
            <li><strong>Process:</strong> Any operation performed on personal information, including collection, use, storage, disclosure, and deletion</li>
          </ul>
        </section>

        <section>
          <h2>19. Effective Date</h2>
          <p>
            This Privacy Policy is effective as of August 5, 2026. It applies to all information collected through our
            website and services on or after this date.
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
