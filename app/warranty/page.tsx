import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Warranty Policy — GameForge",
  description: "Warranty policy for GameForge gaming peripherals. 1-year warranty for most products, 30-day warranty for accessories, claim process, and limitations.",
};

export default function WarrantyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:py-16">
      <div className="mb-10 border-b border-[var(--border)] pb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">Legal</p>
        <h1 className="mt-2 text-4xl font-bold sm:text-5xl" style={{ fontFamily: "var(--font-display)" }}>
          Warranty Policy
        </h1>
        <p className="mt-3 text-sm text-[var(--text-muted)]">
          Last updated: August 5, 2026 · {siteConfig.legal.companyName}, {siteConfig.legal.state}
        </p>
      </div>

      <article className="prose-legal">
        <section>
          <h2>1. Warranty Coverage Overview</h2>
          <p>
            {siteConfig.name} provides warranties on gaming peripherals sold through our website. Our warranties
            cover manufacturing defects in materials and workmanship under normal use conditions. The warranty period
            varies by product category:
          </p>
          <ul>
            <li><strong>Mechanical keyboards and keyboard kits:</strong> 1 year from date of purchase</li>
            <li><strong>RGB lighting kits and LED strips:</strong> 1 year from date of purchase</li>
            <li><strong>Streaming microphones and audio accessories:</strong> 1 year from date of purchase</li>
            <li><strong>Headset stands and cable management:</strong> 1 year from date of purchase</li>
            <li><strong>Controller grips and thumbstick caps:</strong> 30 days from date of purchase</li>
            <li><strong>Mousepads and deskpads:</strong> 30 days from date of purchase</li>
            <li><strong>Custom keycap sets:</strong> 30 days from date of purchase</li>
            <li><strong>Cables, adapters, and small accessories:</strong> 30 days from date of purchase</li>
          </ul>
        </section>

        <section>
          <h2>2. What This Warranty Covers</h2>
          <p>
            This warranty covers manufacturing defects in gaming peripherals, including but not limited to:
          </p>
          <ul>
            <li>Keyboard PCB failures, dead switches, or non-responsive keys</li>
            <li>RGB lighting malfunctions (dead LEDs, controller failures, software connectivity issues)</li>
            <li>Microphone capsule failures, loose connectors, or audio distortion under normal use</li>
            <li>Structural defects in headset stands (broken joints, loose fittings)</li>
            <li>Delamination or surface defects in mousepads occurring without misuse</li>
            <li>Controller grip adhesive failure or material degradation within warranty period</li>
            <li>Loose or broken USB connectors, cables, or wiring defects</li>
          </ul>
        </section>

        <section>
          <h2>3. What This Warranty Does Not Cover</h2>
          <p>This warranty does not cover damage caused by:</p>
          <ul>
            <li>Accidental damage, drops, impacts, or liquid spills on keyboards or electronics</li>
            <li>Unauthorized modification, disassembly, or repair attempts (including switch swapping without proper tools)</li>
            <li>Custom lubrication, filming, or modification of mechanical switches by the customer</li>
            <li>Normal wear and tear (e.g., shine on keycaps, surface wear on mousepads, fading of RGB LED brightness over years)</li>
            <li>Use with incompatible devices or voltages (e.g., connecting RGB lighting to non-standard power sources)</li>
            <li>Improper cleaning or maintenance (e.g., using harsh chemicals on keycaps, submerging electronics)</li>
            <li>Damage during shipping (covered by our Shipping Policy and carrier insurance)</li>
            <li>Damage from power surges, lightning, or electrical faults</li>
            <li>Theft, loss, or damage while in transit to or from the customer</li>
            <li>Cosmetic damage that does not affect product functionality</li>
          </ul>
        </section>

        <section>
          <h2>4. Non-Transferable Warranty</h2>
          <p>
            This warranty is non-transferable and applies only to the original purchaser of the gaming peripheral
            from {siteConfig.name} or an authorized retailer. Proof of purchase from {siteConfig.name} or an authorized
            retailer is required for all warranty claims. Warranty coverage does not extend to:
          </p>
          <ul>
            <li>Second-hand or resold products</li>
            <li>Products purchased from unauthorized sellers or third-party marketplaces</li>
            <li>Products received as gifts (the original purchaser must file the claim)</li>
            <li>Products purchased outside the United States</li>
          </ul>
        </section>

        <section>
          <h2>5. How to File a Warranty Claim</h2>
          <p>
            To file a warranty claim for a defective gaming peripheral, follow these steps:
          </p>
          <ul>
            <li>Email {siteConfig.email} with &ldquo;Warranty Claim&rdquo; and your order number in the subject line</li>
            <li>Include your name, contact information, and shipping address</li>
            <li>Describe the defect and when it first occurred</li>
            <li>Attach clear photos or a short video demonstrating the defect</li>
            <li>Include the product serial number (if applicable) and proof of purchase</li>
          </ul>
          <p>
            Our support team will review your claim within 2-3 business days and respond with one of the following:
          </p>
          <ul>
            <li><strong>Approved:</strong> We will provide a prepaid return label and instructions for sending the defective item</li>
            <li><strong>Additional information needed:</strong> We may request more photos, a video, or additional details</li>
            <li><strong>Denied:</strong> We will explain why the claim does not qualify under this warranty</li>
          </ul>
        </section>

        <section>
          <h2>6. Warranty Remedies</h2>
          <p>
            If your warranty claim is approved, {siteConfig.name} will, at our discretion, provide one of the following
            remedies:
          </p>
          <ul>
            <li><strong>Replacement:</strong> We send a new or refurbished equivalent gaming peripheral at no cost</li>
            <li><strong>Repair:</strong> We repair the defective item and return it to you</li>
            <li><strong>Store credit:</strong> If the product is discontinued, we issue store credit equal to the original purchase price</li>
            <li><strong>Refund:</strong> In rare cases where replacement and repair are not feasible, we may issue a prorated refund based on the remaining warranty period</li>
          </ul>
          <p>
            Shipping costs for warranty replacements and repairs are covered by {siteConfig.name}. The warranty period
            for replacement products is 90 days or the remainder of the original warranty, whichever is longer.
          </p>
        </section>

        <section>
          <h2>7. Warranty Limitations</h2>
          <p>
            THE WARRANTIES DESCRIBED IN THIS POLICY ARE THE SOLE AND EXCLUSIVE WARRANTIES PROVIDED BY {siteConfig.name.toUpperCase()}.
            TO THE MAXIMUM EXTENT PERMITTED BY LAW, WE DISCLAIM ALL OTHER WARRANTIES, EXPRESS OR IMPLIED, INCLUDING
            BUT NOT LIMITED TO IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE. WE DO NOT
            WARRANT THAT GAMING PERIPHERALS WILL MEET YOUR SPECIFIC REQUIREMENTS OR THAT OPERATION WILL BE
            UNINTERRUPTED OR ERROR-FREE.
          </p>
        </section>

        <section>
          <h2>8. Limitation of Liability</h2>
          <p>
            {siteConfig.name}&apos;s total liability under this warranty shall not exceed the original purchase price
            of the gaming peripheral. We are not liable for any indirect, incidental, special, or consequential
            damages, including but not limited to loss of gaming performance, loss of streaming revenue, damage to
            other equipment, or data loss resulting from product failure.
          </p>
        </section>

        <section>
          <h2>9. State Law Rights</h2>
          <p>
            Some states do not allow limitations on implied warranties or the exclusion of consequential damages, so
            the above limitations may not apply to you. This warranty gives you specific legal rights, and you may
            also have other rights that vary from state to state.
          </p>
        </section>

        <section>
          <h2>10. Contact Us</h2>
          <p>
            For warranty claims or questions about our warranty policy, please contact us:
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
