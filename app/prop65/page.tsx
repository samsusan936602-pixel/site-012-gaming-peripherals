import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Proposition 65 Warning — GameForge",
  description: "California Proposition 65 warning for GameForge gaming peripherals. Lead, cadmium, phthalates, and electronic components.",
};

export default function Prop65Page() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:py-16">
      <div className="mb-10 border-b border-[var(--border)] pb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">Legal</p>
        <h1 className="mt-2 text-4xl font-bold sm:text-5xl" style={{ fontFamily: "var(--font-display)" }}>
          Proposition 65 Warning
        </h1>
        <p className="mt-3 text-sm text-[var(--text-muted)]">
          Last updated: August 5, 2026 · {siteConfig.legal.companyName}, {siteConfig.legal.state}
        </p>
      </div>

      <article className="prose-legal">
        <section>
          <div style={{ background: "var(--surface)", border: "1px solid var(--border)", padding: "1rem 1.5rem", margin: "1rem 0" }}>
            <p style={{ margin: 0, fontWeight: 600, color: "var(--text)" }}>
              ⚠ CALIFORNIA PROPOSITION 65 WARNING
            </p>
            <p style={{ margin: "0.5rem 0 0" }}>
              This product can expose you to chemicals including lead, cadmium, and phthalates, which are known to the
              State of California to cause cancer, birth defects, or other reproductive harm. For more information, visit
              {" "}<a href="https://www.p65warnings.ca.gov" className="link-underline" target="_blank" rel="noopener noreferrer">www.P65Warnings.ca.gov</a>.
            </p>
          </div>
        </section>

        <section>
          <h2>1. What Is Proposition 65</h2>
          <p>
            Proposition 65 (officially the Safe Drinking Water and Toxic Enforcement Act of 1986) is a California law
            that requires businesses to provide warnings to California residents about significant exposures to
            chemicals that cause cancer, birth defects, or other reproductive harm. These chemicals can be present in
            consumer products, including electronic gaming peripherals and accessories.
          </p>
          <p>
            The California Office of Environmental Health Hazard Assessment (OEHHA) maintains the list of chemicals
            subject to Proposition 65, which currently includes over 900 substances. The full list is available at{" "}
            <a href="https://www.p65warnings.ca.gov" className="link-underline" target="_blank" rel="noopener noreferrer">www.P65Warnings.ca.gov</a>.
          </p>
        </section>

        <section>
          <h2>2. Why GameForge Products Carry This Warning</h2>
          <p>
            Gaming peripherals sold by {siteConfig.name} — including mechanical keyboards, RGB lighting kits, controller
            grips, headset stands, and streaming microphones — contain electronic components, plastic materials, metal
            parts, and cables that may contain trace amounts of Proposition 65-listed chemicals. We provide this warning
            out of an abundance of caution and to comply with California law.
          </p>
          <p>
            The presence of a Proposition 65 warning does not necessarily mean that a product will cause harm. The
            warning is required when exposure to a listed chemical exceeds a &ldquo;safe harbor&rdquo; level established
            by OEHHA, or when a business chooses to provide the warning without conducting a specific exposure
            assessment.
          </p>
        </section>

        <section>
          <h2>3. Lead and Cadmium</h2>
          <p>
            Some gaming peripheral products may contain trace amounts of <strong>lead</strong> or{" "}
            <strong>cadmium</strong>, both of which are on the Proposition 65 list. These metals may be present in:
          </p>
          <ul>
            <li>Solder used in keyboard PCBs and RGB lighting controllers</li>
            <li>Metal components in headset stands and microphone boom arms</li>
            <li>Electrical contacts in USB cables and connectors</li>
            <li>Battery cells in wireless gaming peripherals</li>
            <li>Pigments or colorants used in certain keycap and mousepad materials</li>
          </ul>
          <p>
            Lead is known to the State of California to cause cancer and birth defects or other reproductive harm.
            Cadmium is known to cause cancer and reproductive harm.
          </p>
        </section>

        <section>
          <h2>4. Electronic Components</h2>
          <p>
            Electronic gaming peripherals contain circuit boards, microcontrollers, LEDs, and wiring that may include
            Proposition 65-listed substances such as:
          </p>
          <ul>
            <li><strong>Lead</strong> — in solder joints on keyboard PCBs and RGB controller boards</li>
            <li><strong>Antimony trioxide</strong> — in flame-retardant treatments for electronic casings</li>
            <li><strong>Carbon black</strong> — in plastic housings for keyboards, microphones, and controllers</li>
            <li><strong>Nickel</strong> — in metal plating on USB connectors and switch contacts</li>
          </ul>
          <p>
            These substances are typically enclosed within the product housing and do not present a risk of exposure
            during normal use. However, California law requires the warning regardless of actual exposure risk.
          </p>
        </section>

        <section>
          <h2>5. Phthalates</h2>
          <p>
            Some gaming peripheral products may contain <strong>phthalates</strong>, which are chemicals used to make
            plastics more flexible and durable. Phthalates are on the Proposition 65 list as chemicals known to cause
            birth defects or other reproductive harm. Phthalates may be present in:
          </p>
          <ul>
            <li>PVC insulation on USB cables and braided cable sleeves</li>
            <li>Rubberized grips on controller accessories and thumbstick caps</li>
            <li>Anti-slip bases on mousepads and deskpads</li>
            <li>Flexible plastic components in headset stands and cable management clips</li>
          </ul>
        </section>

        <section>
          <h2>6. How to Reduce Exposure</h2>
          <p>
            To minimize potential exposure to Proposition 65-listed chemicals in gaming peripherals:
          </p>
          <ul>
            <li>Wash your hands after handling gaming peripherals, especially before eating or drinking</li>
            <li>Do not disassemble, crush, or incinerate electronic components</li>
            <li>Keep products away from children who may put cables or small parts in their mouths</li>
            <li>Use products in well-ventilated areas, especially when first unboxing new items</li>
            <li>Dispose of electronic gaming peripherals at designated e-waste recycling facilities</li>
            <li>Avoid modifying or soldering keyboard PCBs without proper safety equipment</li>
          </ul>
        </section>

        <section>
          <h2>7. OEHHA Resources</h2>
          <p>
            For more information about Proposition 65, the list of chemicals, and safe harbor levels, please visit the
            California Office of Environmental Health Hazard Assessment (OEHHA) website:
          </p>
          <ul>
            <li><strong>OEHHA Proposition 65 Portal:</strong> <a href="https://www.p65warnings.ca.gov" className="link-underline" target="_blank" rel="noopener noreferrer">www.P65Warnings.ca.gov</a></li>
            <li><strong>OEHHA Main Site:</strong> <a href="https://oehha.ca.gov" className="link-underline" target="_blank" rel="noopener noreferrer">oehha.ca.gov</a></li>
            <li><strong>Phone:</strong> (916) 324-7572</li>
            <li><strong>Email:</strong> <a href="mailto:P65.Questions@oehha.ca.gov" className="link-underline">P65.Questions@oehha.ca.gov</a></li>
          </ul>
        </section>

        <section>
          <h2>8. Contact Us</h2>
          <p>
            If you have questions about Proposition 65 warnings on {siteConfig.name} gaming peripherals, please
            contact us:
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
