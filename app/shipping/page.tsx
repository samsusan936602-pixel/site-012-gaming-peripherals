import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Shipping Policy — GameForge",
  description: "Shipping policy for GameForge gaming peripherals. US-only shipping, APO/FPO, HI/AK surcharges, and delivery times.",
};

export default function ShippingPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:py-16">
      <div className="mb-10 border-b border-[var(--border)] pb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">Legal</p>
        <h1 className="mt-2 text-4xl font-bold sm:text-5xl" style={{ fontFamily: "var(--font-display)" }}>
          Shipping Policy
        </h1>
        <p className="mt-3 text-sm text-[var(--text-muted)]">
          Last updated: August 5, 2026 · {siteConfig.legal.companyName}, {siteConfig.legal.state}
        </p>
      </div>

      <article className="prose-legal">
        <section>
          <h2>1. Shipping Coverage — United States Only</h2>
          <p>
            {siteConfig.name} ships gaming peripherals exclusively to addresses within the 50 United States. We do
            not ship internationally or to U.S. territories outside the continental United States (excluding APO/FPO/DPO
            addresses — see Section 3). All orders are shipped from our fulfillment centers located within the United
            States.
          </p>
        </section>

        <section>
          <h2>2. Order Processing Time</h2>
          <p>
            Orders for in-stock gaming peripherals (keyboards, mousepads, RGB lighting, controller grips, audio
            accessories) are processed within 1-2 business days after payment verification. Orders placed on weekends
            or federal holidays are processed the next business day.
          </p>
          <ul>
            <li><strong>Standard in-stock items:</strong> Processed within 1-2 business days</li>
            <li><strong>Custom or personalized keycap sets:</strong> May require 3-5 business days processing</li>
            <li><strong>Pre-order items:</strong> Shipped on or after the release date listed on the product page</li>
            <li><strong>Backordered items:</strong> Shipped as soon as inventory is replenished; you will be notified via email</li>
          </ul>
        </section>

        <section>
          <h2>3. APO/FPO/DPO Military Addresses</h2>
          <p>
            We proudly ship to APO, FPO, and DPO military addresses for U.S. service members stationed abroad.
            Orders shipped to military addresses are sent via USPS Priority Mail and typically take 7-21 business days
            for delivery, depending on the destination. All APO/FPO/DPO orders must comply with USPS military mail
            restrictions.
          </p>
          <ul>
            <li>Maximum package weight: 70 lbs</li>
            <li>Maximum package length: 108 inches combined length and girth</li>
            <li>Restricted items (e.g., lithium batteries in RGB lighting kits) may have additional shipping limitations</li>
            <li>Customs forms are required for all APO/FPO/DPO shipments</li>
          </ul>
        </section>

        <section>
          <h2>4. PO Box Shipping</h2>
          <p>
            We ship to PO Box addresses via USPS only. Large gaming peripheral orders (e.g., oversized desk pads,
            keyboard kits, or headset stand bundles) that exceed USPS size restrictions may require a physical street
            address. If your order cannot be shipped to a PO Box, we will contact you to provide an alternative
            shipping address.
          </p>
          <ul>
            <li>USPS Priority Mail: Delivered to PO Box, 3-7 business days</li>
            <li>USPS Priority Mail Express: Delivered to PO Box, 1-2 business days</li>
            <li>Oversized items (deskpads larger than 36&quot;, large keyboard kits) require a physical address</li>
          </ul>
        </section>

        <section>
          <h2>5. Hawaii and Alaska Surcharges</h2>
          <p>
            Orders shipped to Hawaii and Alaska incur additional shipping surcharges due to increased carrier rates
            and transit times. These surcharges are calculated at checkout and displayed before you confirm your order.
          </p>
          <ul>
            <li><strong>Hawaii/Alaska Standard Shipping:</strong> Base rate + $15.00 surcharge, 5-10 business days</li>
            <li><strong>Hawaii/Alaska Expedited Shipping:</strong> Base rate + $20.00 surcharge, 3-5 business days</li>
            <li><strong>Overnight shipping:</strong> Not available for Hawaii and Alaska</li>
            <li>Free shipping threshold does not apply to Hawaii and Alaska orders; standard rates and surcharges apply</li>
          </ul>
        </section>

        <section>
          <h2>6. Shipping Methods and Rates</h2>
          <p>
            We offer the following shipping methods for gaming peripheral orders within the continental United States:
          </p>
          <ul>
            <li><strong>Standard Shipping:</strong> ${siteConfig.shipping.standardRate.toFixed(2)} — 3-7 business days. Free on orders over ${siteConfig.shipping.freeThreshold}</li>
            <li><strong>Expedited Shipping:</strong> ${siteConfig.shipping.expeditedRate.toFixed(2)} — 2-3 business days</li>
            <li><strong>Overnight Shipping:</strong> ${siteConfig.shipping.overnightRate.toFixed(2)} — 1 business day (order by 12:00 PM ET, Mon-Fri)</li>
          </ul>
          <p>
            Shipping rates are calculated based on package weight, dimensions, and destination. Oversized items such
            as XL deskpads and large RGB lighting kits may incur additional handling fees.
          </p>
        </section>

        <section>
          <h2>7. Customs, Duties, and Taxes</h2>
          <p>
            Because we ship exclusively within the United States, no international customs duties or import taxes
            apply to orders shipped to the 50 states. For APO/FPO/DPO military addresses, the destination country
            may impose customs duties or restrictions. The recipient is responsible for any applicable customs duties,
            taxes, or fees imposed by the host country for military mail.
          </p>
          <p>
            Applicable state and local sales tax is collected at checkout based on the shipping address. Tax rates
            vary by state and locality.
          </p>
        </section>

        <section>
          <h2>8. Delivery Estimates and Delays</h2>
          <p>
            Delivery estimates are not guaranteed and are based on carrier-provided transit times. {siteConfig.name}
            is not responsible for shipping delays caused by:
          </p>
          <ul>
            <li>Carrier delays (USPS, UPS, FedEx operational disruptions)</li>
            <li>Weather events, natural disasters, or acts of God</li>
            <li>Incorrect or incomplete shipping addresses provided by the customer</li>
            <li>Failed delivery attempts or packages held at carrier facilities</li>
            <li>Holiday season volume (November-December may add 2-5 business days)</li>
            <li>Supply chain disruptions affecting gaming peripheral inventory</li>
          </ul>
          <p>
            If your order is significantly delayed (more than 10 business days beyond the estimated delivery date),
            please contact us at {siteConfig.email} and we will initiate a carrier investigation.
          </p>
        </section>

        <section>
          <h2>9. Lost, Stolen, or Misdelivered Packages</h2>
          <p>
            If your tracking information shows &ldquo;Delivered&rdquo; but you have not received your gaming peripheral
            order, please take the following steps:
          </p>
          <ul>
            <li>Check around your property, with neighbors, and with building management</li>
            <li>Wait 24 hours — carriers sometimes mark packages as delivered before actual delivery</li>
            <li>Contact the carrier directly with your tracking number to file a claim</li>
            <li>Report the missing package to {siteConfig.name} within 7 days of the marked delivery date</li>
          </ul>
          <p>
            For packages valued over $500 (e.g., premium mechanical keyboard kits, high-end streaming microphone
            bundles), we require a signature on delivery. {siteConfig.name} is not responsible for packages stolen
            after confirmed delivery to the address provided at checkout.
          </p>
        </section>

        <section>
          <h2>10. Order Tracking</h2>
          <p>
            Once your order ships, you will receive a shipping confirmation email containing your tracking number and
            a link to track your package. You can also view tracking information in your {siteConfig.name} account
            under Order History. Tracking updates may take 24-48 hours to appear after shipment.
          </p>
        </section>

        <section>
          <h2>11. Address Changes and Order Modifications</h2>
          <p>
            If you need to change your shipping address after placing an order, contact us immediately at
            {siteConfig.email} or {siteConfig.phone}. Address changes are only possible before the order has been
            processed and shipped. Once an order enters the fulfillment process, no changes can be made.
          </p>
        </section>

        <section>
          <h2>12. Contact Us</h2>
          <p>
            For any shipping-related questions or concerns, please contact us:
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
