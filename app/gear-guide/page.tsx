import { allProducts } from "@/lib/data/products";
import Image from "next/image";

export const metadata = { title: "Gear Guides — GameForge" };

const guides = [
  { title: "Choosing Your First Custom Keycaps", cat: "keycaps-switches", content: [
    { h: "PBT vs ABS", p: "PBT (polybutylene terephthalate) keycaps are denser, more durable, and resistant to shine. ABS (acrylonitrile butadiene styrene) is lighter and develops a shine over time but allows for thinner walls and sharper legends." },
    { h: "Profiles", p: "Cherry profile is the most popular — a medium height with a sculpted top. OEM is similar but slightly taller. XDA and DSA are uniform height across all rows. SA is tall and sculpted with a retro feel." },
    { h: "Thickness", p: "Thicker keycaps (1.3-1.5mm) produce a deeper, thockier sound. Thinner caps (0.8-1.0mm) sound higher-pitched and more clacky." },
    { h: "Compatibility", p: "All keycaps listed on GameForge are MX-compatible. Check the product page for specific layout support (full size, TKL, 75%, 65%, 60%)." },
  ]},
  { title: "RGB Lighting Setup Guide", cat: "rgb-lighting", content: [
    { h: "Controller Types", p: "Standalone USB controllers work without proprietary software and are compatible with any RGB strip. Software-based controllers (iCUE, Razer Synapse) offer more customization but require compatible hardware." },
    { h: "LED Types", p: "SMD5050 LEDs are the standard for RGB strips — bright, reliable, and widely supported. SMD3528 is cheaper but less bright. SMD2835 offers the best brightness-to-power ratio." },
    { h: "Voltage", p: "Most USB-powered RGB strips run on 5V. Longer strips (5m+) may experience voltage drop — the far end will be dimmer. Use a 12V or 24V setup for runs over 3m." },
    { h: "Sync Modes", p: "Music sync uses a microphone to match lighting to audio. Screen sync (Ambilight-style) mirrors your display colors. Software sync coordinates with other RGB peripherals." },
  ]},
  { title: "Mousepad Size: Does It Matter?", cat: "mousepads-deskpads", content: [
    { h: "Standard vs XL", p: "Standard mousepads (35x25cm) suit most users. XL and extended deskpads (80x30cm or larger) cover the full desk area, providing consistent tracking for both mouse and keyboard." },
    { h: "Cloth vs Hard", p: "Cloth pads offer more control and comfort. Hard pads (plastic, glass) offer less friction and faster glide. Most competitive gamers prefer cloth for the balance of control and speed." },
    { h: "Stitching", p: "Stitched edges prevent fraying and extend lifespan. Non-stitched pads are cheaper but will peel at the edges within 6-12 months of heavy use." },
    { h: "Thickness", p: "3mm is standard. 4mm provides more cushioning for wrist comfort. 2mm is preferred by low-sensitivity players who want minimal lift." },
  ]},
  { title: "Controller Grip Installation", cat: "controller-grips", content: [
    { h: "Surface Prep", p: "Clean the controller surface with isopropyl alcohol before applying grips. Any oil or residue will weaken adhesion." },
    { h: "Placement", p: "Align grips with the analog stick base. Start from one edge and press outward to avoid air bubbles. Most grips use 3M adhesive that is residue-free." },
    { h: "Compatibility", p: "Check the product page for controller compatibility — PS5 (DualSense), PS4 (DualShock), Xbox Series X|S, and Switch Pro controllers have different stick sizes." },
    { h: "Tall vs Short", p: "Tall thumbsticks increase aiming precision for FPS games. Short sticks are better for fast-paced action games. Concave tops provide grip; convex tops allow smooth circular movement." },
  ]},
  { title: "Headset Stand Setup", cat: "audio-accessories", content: [
    { h: "Clamp vs Freestanding", p: "Clamp mounts attach to the desk edge and save desk space. Freestanding stands sit on the desk and are easier to reposition but take up more surface area." },
    { h: "Cable Management", p: "Look for stands with built-in cable clips or channels. Routing the headset cable through the stand prevents tangles and reduces desk clutter." },
    { h: "Load Capacity", p: "Most stands support up to 3.3 lbs (1.5kg). Heavy headsets (over 400g) should use a stand with a wider base for stability." },
    { h: "Rotation", p: "360° rotation allows you to swivel the headset without moving the stand. This is useful for dual-monitor setups where the headset is between screens." },
  ]},
  { title: "Switch Lubing Basics", cat: "keycaps-switches", content: [
    { h: "Why Lube?", p: "Lubing switches reduces spring ping, smoothens the stem travel, and deepens the sound. Krytox 205g0 is the most popular lubricant for linear switches." },
    { h: "Tools Needed", p: "A switch opener, brush, and lube are the minimum. A switch holder and spring puller make the process faster. Film is optional but reduces housing wobble." },
    { h: "Tactile vs Linear", p: "Linear switches benefit most from lubing — the entire stem gets coated. Tactile switches should avoid lubing the tactile bump area to preserve the tactile feel." },
    { h: "Time Investment", p: "Lubing a full keyboard (60-104 switches) takes 2-4 hours. It's tedious but produces a noticeable improvement in sound and feel." },
  ]},
];

export default function GearGuidePage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="font-display text-4xl font-bold text-[var(--text)] mb-6">Gear Guides</h1>
      <p className="text-[var(--text-secondary)] mb-12">Technical breakdowns of gaming peripherals. No marketing fluff — just the specs and details that matter.</p>
      {guides.map((g, i) => {
        const product = allProducts.find((p) => p.categorySlug === g.cat);
        return (
          <div key={i} className="mb-12">
            {product?.images[0] && (
              <div className="relative aspect-[16/6] overflow-hidden mb-4" style={{ borderRadius: "var(--radius-lg)" }}>
                <Image src={product.images[0]} alt={g.title} fill sizes="(max-width: 768px) 100vw, 768px" className="object-cover" />
              </div>
            )}
            <h2 className="font-display text-2xl font-bold text-[var(--text)] mb-4">{g.title}</h2>
            {g.content.map((s, j) => (
              <div key={j} className="mb-4">
                <h3 className="font-display text-lg font-bold text-[var(--accent)] mb-1">{s.h}</h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{s.p}</p>
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}
