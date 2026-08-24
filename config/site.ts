export const siteConfig = {
  name: "GameForge",
  tagline: "Gaming Accessories & Peripherals",
  description: "Keycaps, mousepads, RGB lighting, controller grips, headset stands, and streaming microphones. Materials and specs listed on every product page.",
  url: "https://gameforge.shop",
  email: "support@gameforge.shop",
  phone: "+1-800-555-0312",
  address: { street: "500 Madison Ave, Suite 20", city: "New York", state: "NY", zip: "10022", country: "United States" },
  shipping: { freeThreshold: 75, standardRate: 7.95, expeditedRate: 19.95, overnightRate: 34.95 },
  legal: { companyName: "GameForge", state: "New York", governingLaw: "State of New York, United States of America" },
  returnsWindowDays: 7,
};

export const categories = [
  { id: "keycaps-switches", slug: "keycaps-switches", name: "Keycaps & Switches", description: "Custom keycap sets, mechanical switches, pullers, and keyboard mods — PBT, ABS, pudding, and artisan options" },
  { id: "mousepads-deskpads", slug: "mousepads-deskpads", name: "Mousepads & Deskpads", description: "XL desk pads, gaming mousepads, RGB mousepads, and cloth surfaces — stitched edges and anti-slip bases" },
  { id: "rgb-lighting", slug: "rgb-lighting", name: "RGB Lighting", description: "LED strips, RGB light bars, ambient backlighting, and PC case lighting kits — sync-compatible and USB-powered" },
  { id: "controller-grips", slug: "controller-grips", name: "Controller Grips & Accessories", description: "Controller grips, thumb grips, trigger extenders, thumbstick caps, and carrying cases for PS5, Xbox, and Switch" },
  { id: "audio-accessories", slug: "audio-accessories", name: "Audio Accessories", description: "Headset stands, cable hangers, mic boom arms, pop filters, and shock mounts — aluminum construction with cable management" },
];

export const navLinks = [
  { label: "Keycaps", href: "/shop?cat=keycaps-switches", mega: false },
  { label: "Mousepads", href: "/shop?cat=mousepads-deskpads", mega: false },
  { label: "RGB", href: "/shop?cat=rgb-lighting", mega: false },
  { label: "Controllers", href: "/shop?cat=controller-grips", mega: false },
  { label: "Audio", href: "/shop?cat=audio-accessories", mega: false },
  { label: "Shop All", href: "/shop", mega: false },
  { label: "About", href: "/about", mega: false },
];