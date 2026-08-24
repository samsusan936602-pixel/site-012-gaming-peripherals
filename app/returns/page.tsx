import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Returns Policy — GameForge",
  description: "Returns policy for GameForge gaming peripherals. 7-day return window, exchanges, return labels, and non-returnable items.",
};

export default function ReturnsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:py-16">
      <div className="mb-10 border-b border-[var(--border)] pb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">Legal</p>
        <h1 className="mt-2 text-4xl font-bold sm:text-5xl" style={{ fontFamily: "var(--font-display)" }}>
          Returns Policy
        </h1>
        <p className="mt-3 text-sm text-[var(--text-muted)]">
          Last updated: August 5, 2026 · {siteConfig.legal.companyName}, {siteConfig.legal.state}
        </p>
      </div>

      <article className="prose-legal">
        <section>
          <h2>1. Return Window — {siteConfig.returnsWindowDays} Days</h2>
          <p>
            {siteConfig.name} offers a {siteConfig.returnsWindowDays}-day return window starting from the date your
            gaming peripheral order is delivered. You must initiate a return request within {siteConfig.returnsWindowDays}
            calendar days of the delivery date shown on your tracking information. Returns initiated after the
            {siteConfig.returnsWindowDays}-day window will not be accepted.
          </p>
          <p>
            To be eligible for a return, your gaming keyboard, mousepad, RGB lighting kit, controller grip, headset
            stand, or streaming microphone must be:
          </p>
          <ul>
            <li>In its original condition and packaging (original boxes, inserts, and accessories)</li>
            <li>Unused and free from signs of wear, scratches, or modifications</li>
            <li>With all original accessories, cables, manuals, and documentation included</li>
            <li>With the original receipt or proof of purchase</li>
          </ul>
        </section>

        <section>
          <h2>2. How to Initiate a Return</h2>
          <p>To start a return, follow these steps:</p>
          <ul>
            <li>Email {siteConfig.email} with your order number and the item(s) you wish to return</li>
            <li>Include the reason for return and photos if the item is damaged or defective</li>
            <li>Wait for a return authorization (RA) number — do not ship items back without an RA number</li>
            <li>Once approved, you will receive return shipping instructions and a prepaid return label (if applicable)</li>
            <li>Package the item securely in its original packaging and attach the return label</li>
            <li>Drop off the package at the designated carrier location</li>
          </ul>
          <p>
            Returns sent without an RA number or to the wrong address will not be accepted and will be returned to
            sender at your expense.
          </p>
        </section>

        <section>
          <h2>3. Return Shipping Labels</h2>
          <p>
            Return shipping costs are handled as follows:
          </p>
          <ul>
            <li><strong>Defective or incorrect items:</strong> We provide a prepaid return label at no cost to you</li>
            <li><strong>Change-of-mind returns:</strong> Return shipping costs are deducted from your refund ($8.95 for standard-size items, $14.95 for oversized items like XL deskpads)</li>
            <li><strong>High-value returns ($500+):</strong> Insured return label provided at no cost — see Section 6</li>
          </ul>
          <p>
            We recommend using a trackable shipping method for all returns. {siteConfig.name} is not responsible for
            return packages lost in transit without tracking.
          </p>
        </section>

        <section>
          <h2>4. Exchanges</h2>
          <p>
            We offer exchanges for gaming peripherals within the {siteConfig.returnsWindowDays}-day return window,
            subject to product availability. To request an exchange:
          </p>
          <ul>
            <li>Email {siteConfig.email} with your order number and the item you want to exchange</li>
            <li>Specify the replacement product, color, or variant you want (e.g., different keycap profile, mousepad size, RGB lighting color)</li>
            <li>We will issue a return authorization and hold the replacement item for 7 days</li>
            <li>Once we receive your returned item and verify its condition, we will ship the replacement</li>
            <li>If the replacement item costs more, you will be charged the difference; if less, you will be refunded the difference</li>
          </ul>
          <p>
            If the requested exchange item is out of stock, we will offer a full refund instead.
          </p>
        </section>

        <section>
          <h2>5. Damaged or Defective Items</h2>
          <p>
            If your gaming peripheral arrives damaged or defective (e.g., broken keycap, non-functional RGB lighting,
            cracked mousepad, malfunctioning microphone), you must report it to {siteConfig.email} within{" "}
            <strong>48 hours of delivery</strong>. Include your order number, a description of the issue, and clear
            photos of the damage or defect.
          </p>
          <ul>
            <li>We will provide a prepaid return label for damaged/defective items</li>
            <li>Upon inspection, we will either send a replacement or issue a full refund (including original shipping)</li>
            <li>If the item is deemed to have user-caused damage, the return may be denied</li>
            <li>Do not attempt to repair or modify the defective product yourself, as this voids the return</li>
          </ul>
        </section>

        <section>
          <h2>6. High-Value Returns ($500+)</h2>
          <p>
            For returns of gaming peripherals valued at $500 or more (e.g., premium custom mechanical keyboard kits,
            high-end streaming microphone packages, professional audio accessory bundles), we provide:
          </p>
          <ul>
            <li>A fully insured prepaid return label at no cost to you</li>
            <li>Signature confirmation on the return delivery to our warehouse</li>
            <li>Priority inspection and expedited refund processing (3-5 business days instead of 5-10)</li>
            <li>Dedicated support contact for your high-value return case</li>
          </ul>
          <p>
            High-value items must be returned in their original unopened packaging with all accessories, certificates
            of authenticity, and documentation. Any missing components may result in a partial refund deduction.
          </p>
        </section>

        <section>
          <h2>7. Non-Returnable Items</h2>
          <p>The following gaming peripheral products are non-returnable:</p>
          <ul>
            <li><strong>Custom or personalized keycap sets</strong> — made-to-order items cannot be restocked</li>
            <li><strong>Opened consumables</strong> — switch lubricant, keyboard cleaning kits, adhesive cable management strips</li>
            <li><strong>Modified or altered products</strong> — any product that has been opened, modified, lubed, or customized by the customer</li>
            <li><strong>Final sale or clearance items</strong> — clearly marked as non-returnable on the product page</li>
            <li><strong>Gift cards</strong> — digital or physical gift cards are non-refundable</li>
            <li><strong>Items returned outside the {siteConfig.returnsWindowDays}-day window</strong></li>
            <li><strong>Items missing original packaging or accessories</strong></li>
          </ul>
        </section>

        <section>
          <h2>8. Return Inspection Process</h2>
          <p>
            Once we receive your returned gaming peripheral, our team will inspect it within 3-5 business days. You
            will be notified via email of the inspection results:
          </p>
          <ul>
            <li><strong>Approved:</strong> Full refund or exchange processed — see our <a href="/refund" className="link-underline">Refund Policy</a></li>
            <li><strong>Partial approval:</strong> Restocking fee (15-25%) applied due to minor wear, missing accessories, or damaged packaging</li>
            <li><strong>Denied:</strong> Item returned to you at your expense; no refund issued</li>
          </ul>
        </section>

        <section>
          <h2>9. Restocking Fees</h2>
          <p>
            A restocking fee may apply to change-of-mind returns of gaming peripherals in the following circumstances:
          </p>
          <ul>
            <li>15% restocking fee for items returned in opened but like-new condition</li>
            <li>25% restocking fee for items with damaged original packaging</li>
            <li>No restocking fee for defective or incorrect items received</li>
            <li>No restocking fee for unopened items in original sealed packaging</li>
          </ul>
        </section>

        <section>
          <h2>10. Contact Us</h2>
          <p>
            For any questions about returns or exchanges, please contact us:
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
