import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Refund Policy — GameForge",
  description: "Refund policy for GameForge gaming peripherals. Partial refunds, exchange price differences, order cancellation, and processing times.",
};

export default function RefundPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:py-16">
      <div className="mb-10 border-b border-[var(--border)] pb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">Legal</p>
        <h1 className="mt-2 text-4xl font-bold sm:text-5xl" style={{ fontFamily: "var(--font-display)" }}>
          Refund Policy
        </h1>
        <p className="mt-3 text-sm text-[var(--text-muted)]">
          Last updated: August 5, 2026 · {siteConfig.legal.companyName}, {siteConfig.legal.state}
        </p>
      </div>

      <article className="prose-legal">
        <section>
          <h2>1. Refund Eligibility</h2>
          <p>
            Refunds are issued for gaming peripherals returned in accordance with our{" "}
            <a href="/returns" className="link-underline">Returns Policy</a> within the {siteConfig.returnsWindowDays}-day
            return window. To be eligible for a refund:
          </p>
          <ul>
            <li>The return must be initiated within {siteConfig.returnsWindowDays} days of delivery</li>
            <li>The item must pass our return inspection (see Returns Policy, Section 8)</li>
            <li>A valid return authorization (RA) number must have been issued</li>
            <li>The item must be received at our warehouse in returnable condition</li>
          </ul>
        </section>

        <section>
          <h2>2. Full Refunds</h2>
          <p>
            A full refund (100% of the product price) is issued when:
          </p>
          <ul>
            <li>The gaming peripheral is defective or arrived damaged (reported within 48 hours of delivery)</li>
            <li>We shipped the wrong item (wrong keycap set, incorrect mousepad size, wrong RGB lighting color)</li>
            <li>The item is returned unopened in its original sealed packaging</li>
            <li>The order was cancelled before processing (see Section 5)</li>
          </ul>
          <p>
            Full refunds include the full product price and original shipping charges. Return shipping is free for
            defective/incorrect items.
          </p>
        </section>

        <section>
          <h2>3. Partial Refunds</h2>
          <p>
            Partial refunds are issued when gaming peripherals are returned in less-than-original condition:
          </p>
          <ul>
            <li><strong>15% deduction:</strong> Item opened but in like-new condition with all accessories and intact packaging</li>
            <li><strong>25% deduction:</strong> Item with damaged original packaging or minor signs of use</li>
            <li><strong>50% deduction:</strong> Item missing non-essential accessories (e.g., extra keycap puller, cable tie, manual)</li>
            <li><strong>No refund:</strong> Item missing essential components (e.g., keyboard PCB, RGB controller, microphone capsule) or showing signs of modification</li>
          </ul>
          <p>
            For change-of-mind returns, original shipping charges are non-refundable, and return shipping costs are
            deducted from the refund amount.
          </p>
        </section>

        <section>
          <h2>4. Exchange Price Differences</h2>
          <p>
            When exchanging a gaming peripheral for a different product or variant:
          </p>
          <ul>
            <li><strong>Higher-priced replacement:</strong> You are charged the difference between the original item and the replacement item at current retail prices</li>
            <li><strong>Lower-priced replacement:</strong> We refund the difference to your original payment method within 5-10 business days</li>
            <li><strong>Same-price replacement:</strong> No additional charge or refund — we simply ship the replacement</li>
            <li><strong>Out-of-stock replacement:</strong> We issue a full refund for the original item instead of an exchange</li>
          </ul>
          <p>
            Price differences are calculated based on the prices at the time the exchange is processed, not the
            original order date. Promotional discounts from the original order do not carry over to exchange items.
          </p>
        </section>

        <section>
          <h2>5. Order Cancellation</h2>
          <p>
            You may cancel an order for gaming peripherals without penalty under the following conditions:
          </p>
          <ul>
            <li><strong>Before processing (within 1 hour of order placement):</strong> Full refund including shipping — contact {siteConfig.email} immediately</li>
            <li><strong>After processing but before shipping:</strong> Full refund of product price; shipping charges may not be refundable if a label has been generated</li>
            <li><strong>After shipping:</strong> Order cannot be cancelled — you must follow the Returns Policy process after delivery</li>
            <li><strong>Pre-orders:</strong> Can be cancelled anytime before the item ships; pre-order deposits (if any) are fully refundable</li>
          </ul>
          <p>
            To cancel an order, email {siteConfig.email} with your order number and &ldquo;CANCEL ORDER&rdquo; in the
            subject line, or call {siteConfig.phone} during business hours (Mon-Fri, 9:00 AM - 6:00 PM ET).
          </p>
        </section>

        <section>
          <h2>6. Refund Processing Time</h2>
          <p>
            Once your returned gaming peripheral is received and inspected, refunds are processed as follows:
          </p>
          <ul>
            <li><strong>Refund approval:</strong> 3-5 business days after item receipt and inspection</li>
            <li><strong>Refund posting to original payment method:</strong> 5-10 business days after approval</li>
            <li><strong>Credit card refunds:</strong> 5-7 business days depending on your bank</li>
            <li><strong>PayPal refunds:</strong> 3-5 business days</li>
            <li><strong>Apple Pay refunds:</strong> 5-7 business days depending on your card issuer</li>
          </ul>
          <p>
            You will receive an email notification when your refund has been processed. If you have not received your
            refund after 10 business days, please contact your bank first, then {siteConfig.email} if the bank cannot
            locate the transaction.
          </p>
        </section>

        <section>
          <h2>7. Original Payment Method</h2>
          <p>
            All refunds are issued to the original payment method used for the purchase. We cannot refund to a
            different card, account, or payment method. If your original payment method is no longer active (e.g.,
            expired credit card, closed PayPal account), the refund will still be processed to that account and your
            bank will redirect it according to their policies.
          </p>
          <ul>
            <li>Credit/debit card refunds are sent to the card used for the original purchase</li>
            <li>PayPal refunds are sent to the PayPal account used for the original purchase</li>
            <li>Apple Pay refunds are sent to the card linked to Apple Pay at the time of purchase</li>
            <li>Gift card refunds (if used partially or fully) are issued as store credit</li>
          </ul>
        </section>

        <section>
          <h2>8. Store Credit</h2>
          <p>
            In certain cases, we may offer store credit as an alternative to a refund:
          </p>
          <ul>
            <li>When the customer requests store credit instead of a refund to their payment method</li>
            <li>For returns that do not qualify for a full cash refund but are accepted as a courtesy</li>
            <li>When a promotional or sale item is returned and the promotion has expired</li>
          </ul>
          <p>
            Store credit is issued as a digital code valid for 12 months from the issue date and can be used for any
            gaming peripheral product on our Site.
          </p>
        </section>

        <section>
          <h2>9. Refund Denial</h2>
          <p>Refunds may be denied in the following circumstances:</p>
          <ul>
            <li>The return was initiated after the {siteConfig.returnsWindowDays}-day return window</li>
            <li>The item shows signs of user modification, disassembly, or unauthorized repair</li>
            <li>The item is missing essential components or original packaging</li>
            <li>The item was damaged due to misuse, abuse, or improper care (e.g., liquid spill on keyboard, physical impact to RGB lighting)</li>
            <li>The return was not authorized with an RA number before shipping</li>
            <li>The item is listed as non-returnable (see Returns Policy, Section 7)</li>
          </ul>
          <p>
            If your refund is denied, we will email you the reason and return the item to you at your expense. You may
            appeal a refund denial by contacting {siteConfig.email} within 7 days of the denial notice.
          </p>
        </section>

        <section>
          <h2>10. Contact Us</h2>
          <p>
            For any questions about refunds, please contact us:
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
