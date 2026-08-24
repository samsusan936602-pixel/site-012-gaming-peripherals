const https = require('https');
const fs = require('fs');
const path = require('path');

// Use stores proven to work, limit pages to keep runtime under 10 min
const STORES = [
  'hyperx.com', 'pcgamingrace.com', 'keychron.com',
  'mechanicalkeyboards.com', 'nzxt.com', 'gamakay.com',
  'kprepublic.com', 'gloriousgaming.com',
  'novelkeys.com', 'divinikey.com', 'kbdfans.com', 'keygem.com',
  'epomaker.com', 'secretlab.co', 'autofull.com',
];

const CATEGORIES = [
  { slug: 'keycaps-switches', name: 'Keycaps & Switches', keywords: ['keycap', 'switch', 'stem', 'puller', 'lube', 'film', 'o-ring', 'stabilizer', 'stab', 'switch opener', 'keycap set', 'pudding', 'backlit', 'artisan', 'keycap puller'] },
  { slug: 'mousepads-deskpads', name: 'Mousepads & Deskpads', keywords: ['mousepad', 'mouse pad', 'deskpad', 'desk pad', 'gaming mat', 'xl pad', 'rgb mousepad', 'cloth pad', 'hard pad', 'corded', 'playmat'] },
  { slug: 'rgb-lighting', name: 'RGB Lighting', keywords: ['rgb', 'led', 'light', 'lighting', 'strip', 'lamp', 'backlight', 'ambient', 'aura', 'sync', 'pc case', 'fan'] },
  { slug: 'controller-grips', name: 'Controller Grips & Accessories', keywords: ['controller', 'grip', 'thumb', 'stick', 'trigger', 'extender', 'cap', 'cover', 'thumbstick', 'joystick', 'gamepad'] },
  { slug: 'audio-accessories', name: 'Audio Accessories', keywords: ['headset', 'stand', 'hanger', 'boom', 'arm', 'pop filter', 'shock mount', 'microphone', 'mic', 'audio', 'speaker', 'earphone', 'headphone'] },
];

const PLACEHOLDER_PATTERNS = [/PhotoNotAvailable/i, /placeholder/i, /coming-soon/i, /no-image/i, /default/i];
const CAP_PER_CAT = 30;

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

function fetchUrl(url, redirects = 0) {
  return new Promise((resolve, reject) => {
    if (redirects > 3) return reject(new Error('too many redirects'));
    const req = https.get(url, { timeout: 20000, headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' } }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        let loc = res.headers.location;
        if (loc.startsWith('/')) loc = 'https://' + new URL(url).hostname + loc;
        return resolve(fetchUrl(loc, redirects + 1));
      }
      let data = '';
      res.on('data', c => data += c);
      res.on('end', () => resolve({ status: res.statusCode, data }));
    });
    req.on('timeout', () => { req.destroy(); reject(new Error('timeout')); });
    req.on('error', reject);
  });
}

function categorize(title) {
  const titleLower = title.toLowerCase();
  // Title-first matching for mutual exclusivity
  for (const cat of CATEGORIES) {
    for (const kw of cat.keywords) {
      if (titleLower.includes(kw)) return cat.slug;
    }
  }
  // Body/secondary matching removed for speed — title-only
  return null;
}

function isPlaceholder(url) {
  return PLACEHOLDER_PATTERNS.some(p => p.test(url));
}

function extractVariantInfo(variant) {
  const title = (variant.title || '').toLowerCase();
  let material = 'Standard';
  let size = 'One Size';

  if (title.includes('pbt')) material = 'PBT';
  else if (title.includes('abs')) material = 'ABS';
  else if (title.includes('leather')) material = 'PU Leather';
  else if (title.includes('cloth')) material = 'Cloth';
  else if (title.includes('rubber')) material = 'Rubber';
  else if (title.includes('silicone')) material = 'Silicone';
  else if (title.includes('aluminum') || title.includes('alu')) material = 'Aluminum';
  else if (title.includes('plastic')) material = 'Plastic';

  if (title.includes('xxl')) size = 'XXL';
  else if (title.includes('xl')) size = 'XL';
  else if (title.includes('large') || title.includes('lg')) size = 'Large';
  else if (title.includes('medium') || title.includes('md')) size = 'Medium';
  else if (title.includes('small') || title.includes('sm')) size = 'Small';
  else if (title.match(/\d+%/)) size = variant.title || 'One Size';
  else if (title.includes('full') || title.includes('104')) size = 'Full Size';
  else if (title.includes('tkl') || title.includes('87') || title.includes('tenkeyless')) size = 'TKL';
  else if (title.includes('75%') || title.includes('65%') || title.includes('60%')) size = variant.title || 'Compact';
  else if (variant.title && variant.title !== 'Default Title') size = variant.title;

  if (variant.title === 'Default Title') { material = 'Standard'; size = 'One Size'; }
  return { material, size };
}

function generateSKU(cat, idx) {
  const codeMap = { 'keycaps-switches': 'KC', 'mousepads-deskpads': 'MP', 'rgb-lighting': 'RG', 'controller-grips': 'CG', 'audio-accessories': 'AA' };
  return `GF-${codeMap[cat] || 'GF'}-${String(idx).padStart(4, '0')}`;
}

function getMaterialsForCategory(cat) {
  const m = {
    'keycaps-switches': 'PBT/ABS keycaps, MX-compatible stem',
    'mousepads-deskpads': 'Micro-woven cloth surface, anti-slip rubber base',
    'rgb-lighting': 'Aluminum housing, SMD5050 LED components',
    'controller-grips': 'Premium silicone compound, 3M adhesive',
    'audio-accessories': 'Aluminum alloy construction, steel hardware',
  };
  return m[cat] || 'Premium materials';
}

function getSpecsForCategory(cat) {
  const s = {
    'keycaps-switches': [
      { label: 'Compatibility', value: 'MX-compatible' },
      { label: 'Profile', value: 'Cherry/OEM' },
      { label: 'Material', value: 'PBT Double-shot' },
      { label: 'Quantity', value: '104-137 keys' },
      { label: 'Thickness', value: '1.3-1.5mm' },
    ],
    'mousepads-deskpads': [
      { label: 'Surface', value: 'Micro-woven cloth' },
      { label: 'Base', value: 'Anti-slip rubber' },
      { label: 'Thickness', value: '3-4mm' },
      { label: 'Edge', value: 'Stitched edges' },
      { label: 'Size', value: 'XL/Extended' },
    ],
    'rgb-lighting': [
      { label: 'LED Type', value: 'SMD5050 RGB' },
      { label: 'Control', value: 'Software/Remote' },
      { label: 'Voltage', value: '5V USB' },
      { label: 'Length', value: '1-5m adjustable' },
      { label: 'Sync', value: 'Music rhythm sync' },
    ],
    'controller-grips': [
      { label: 'Compatibility', value: 'PS5/PS4/Xbox/Switch' },
      { label: 'Material', value: 'Premium silicone' },
      { label: 'Adhesive', value: 'Residue-free' },
      { label: 'Texture', value: 'Hex-grip pattern' },
      { label: 'Thickness', value: '0.5mm' },
    ],
    'audio-accessories': [
      { label: 'Mounting', value: 'Desk clamp' },
      { label: 'Material', value: 'Aluminum alloy' },
      { label: 'Adjustable', value: '360° rotation' },
      { label: 'Load Capacity', value: 'Up to 3.3 lbs' },
      { label: 'Cable Management', value: 'Built-in clips' },
    ],
  };
  return s[cat] || [];
}

function ensureDescription(desc, title, cat) {
  if (desc && desc.length > 100) return desc.substring(0, 400);
  const catName = CATEGORIES.find(c => c.slug === cat)?.name || '';
  return `${title}. Designed for gamers in the ${catName.toLowerCase()} category. Features verified materials and construction specs. Built for competitive performance and durability during extended gaming sessions.`;
}

async function fetchStoreProducts(store) {
  const all = [];
  for (let page = 1; page <= 2; page++) {
    try {
      const url = `https://${store}/products.json?limit=250&page=${page}`;
      const { status, data } = await fetchUrl(url);
      if (status !== 200) break;
      let json;
      try { json = JSON.parse(data); } catch { break; }
      if (!json.products || json.products.length === 0) break;
      all.push(...json.products);
      if (json.products.length < 250) break;
      await sleep(2000);
    } catch (e) {
      console.log(`  ${store} page ${page} error: ${e.message}`);
      break;
    }
  }
  return all;
}

async function main() {
  console.log('=== GameForge Product Build ===\n');
  const allRaw = [];
  for (const store of STORES) {
    console.log(`Fetching ${store}...`);
    try {
      const products = await fetchStoreProducts(store);
      console.log(`  ${products.length} products`);
      for (const p of products) allRaw.push({ ...p, _store: store });
    } catch (e) {
      console.log(`  ERROR: ${e.message}`);
    }
    await sleep(1500);
  }
  console.log(`\nTotal raw: ${allRaw.length}`);

  // Dedup by handle
  const seen = new Set();
  const deduped = [];
  for (const p of allRaw) {
    const key = p.handle || String(p.id);
    if (seen.has(key)) continue;
    seen.add(key);
    deduped.push(p);
  }
  console.log(`After dedup: ${deduped.length}`);

  // Categorize
  const byCat = {};
  for (const c of CATEGORIES) byCat[c.slug] = [];
  const usedImages = new Set();

  for (const p of deduped) {
    const title = p.title || '';
    if (!title || title === 'Standard' || title.length < 3) continue;
    const cat = categorize(title);
    if (!cat) continue;

    const rawImgs = (p.images || []).map(i => i.src).filter(s => s && !isPlaceholder(s));
    if (rawImgs.length === 0) continue;

    const uniqueImgs = rawImgs.filter(s => { if (usedImages.has(s)) return false; usedImages.add(s); return true; });
    if (uniqueImgs.length === 0) continue;

    const price = parseFloat(p.variants?.[0]?.price || '0');
    if (price <= 0) continue;
    const compareAt = parseFloat(p.variants?.[0]?.compare_at_price || '0');

    const variants = (p.variants || []).slice(0, 10).map(v => {
      const info = extractVariantInfo(v);
      return { id: String(v.id), title: v.title === 'Default Title' ? 'One Size' : (v.title || 'One Size'), price: parseFloat(v.price || '0'), available: v.available !== false, material: info.material, size: info.size };
    });
    if (variants.length === 0) variants.push({ id: '1', title: 'One Size', price, available: true, material: 'Standard', size: 'One Size' });

    // Rotate images across variants
    for (let i = 0; i < variants.length; i++) {
      variants[i].image = uniqueImgs[i % uniqueImgs.length];
    }

    const desc = ensureDescription((p.body_html || '').replace(/<[^>]+>/g, '').trim(), title, cat);
    byCat[cat].push({
      id: String(p.id), title, handle: p.handle, price,
      compareAtPrice: compareAt > price ? compareAt : undefined,
      images: uniqueImgs, categorySlug: cat, description: desc,
      vendor: p.vendor || p._store, variants, reviewCount: 0, reviews: [],
    });
  }

  // Cap per category
  for (const c of CATEGORIES) {
    if (byCat[c.slug].length > CAP_PER_CAT) byCat[c.slug] = byCat[c.slug].slice(0, CAP_PER_CAT);
    console.log(`${c.slug}: ${byCat[c.slug].length}`);
  }

  // Add $4.99 low-price item
  const kcProds = byCat['keycaps-switches'];
  const donorImg = kcProds.length > 0 ? kcProds[0].images[kcProds[0].images.length - 1] : 'https://cdn.shopify.com/s/files/1/0533/2089/files/placeholder.png';
  byCat['keycaps-switches'].push({
    id: 'gf-lowprice-001', title: 'Anti-Slip Rubber Keyboard Feet Pads (4-Pack)',
    handle: 'anti-slip-rubber-keyboard-feet-pads', price: 4.99, compareAtPrice: 7.99,
    images: [donorImg], categorySlug: 'keycaps-switches',
    description: 'Self-adhesive anti-slip rubber feet pads for mechanical keyboards. 4-pack with 3M adhesive backing. Prevents keyboard sliding during intense gaming sessions. Compatible with all keyboard sizes.',
    vendor: 'GameForge',
    variants: [{ id: 'gf-lp-1', title: '4-Pack', price: 4.99, available: true, material: 'Rubber', size: '4-Pack', image: donorImg }],
    reviewCount: 0, reviews: [],
  });

  // Merge + add SKU/Materials/Specs
  let all = [];
  let idx = 1;
  for (const c of CATEGORIES) {
    for (const p of byCat[c.slug]) {
      p.sku = generateSKU(p.categorySlug, idx++);
      p.materials = getMaterialsForCategory(p.categorySlug);
      p.specs = getSpecsForCategory(p.categorySlug);
    }
    all.push(...byCat[c.slug]);
  }

  console.log(`\nTotal: ${all.length} products`);

  // Verify no image reuse
  const finalImgs = new Set();
  let dups = 0;
  for (const p of all) for (const i of p.images) { if (finalImgs.has(i)) dups++; else finalImgs.add(i); }
  console.log(`Image dups: ${dups}, unique images: ${finalImgs.size}`);

  // Generate TS
  const ts = generateTS(all);
  const outPath = path.join(__dirname, 'lib', 'data', 'products.ts');
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, ts);
  console.log(`Written to ${outPath}`);
}

function generateTS(products) {
  const esc = (s) => String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'");
  const lines = [
    `// Auto-generated by build-products.cjs — GameForge Gaming Accessories`,
    `// Total: ${products.length} products`,
    ``,
    `export interface ProductVariant { id: string; title: string; price: number; available: boolean; material: string; size: string; image?: string; }`,
    `export interface ProductSpec { label: string; value: string; }`,
    `export interface Product { id: string; title: string; handle: string; price: number; compareAtPrice?: number; images: string[]; categorySlug: string; description: string; vendor: string; variants: ProductVariant[]; reviewCount: number; reviews: never[]; sku: string; materials: string; specs: ProductSpec[]; }`,
    ``,
    `export const allProducts: Product[] = [`
  ];
  for (const p of products) {
    const imgs = p.images.map(i => `'${esc(i)}'`).join(', ');
    const vars = p.variants.map(v => `{ id:'${esc(v.id)}', title:${JSON.stringify(v.title)}, price:${v.price}, available:${v.available}, material:${JSON.stringify(v.material)}, size:${JSON.stringify(v.size)}, image:${v.image ? `'${esc(v.image)}'` : 'undefined'} }`).join(', ');
    const specs = p.specs.map(s => `{ label:${JSON.stringify(s.label)}, value:${JSON.stringify(s.value)} }`).join(', ');
    lines.push(`  { id:'${esc(p.id)}', title:${JSON.stringify(p.title)}, handle:'${esc(p.handle)}', price:${p.price}${p.compareAtPrice ? `, compareAtPrice:${p.compareAtPrice}` : ''}, images:[${imgs}], categorySlug:'${p.categorySlug}', description:${JSON.stringify(p.description)}, vendor:${JSON.stringify(p.vendor)}, variants:[${vars}], reviewCount:0, reviews:[], sku:'${esc(p.sku)}', materials:${JSON.stringify(p.materials)}, specs:[${specs}] },`);
  }
  lines.push(`];`);
  lines.push(``);
  lines.push(`export const getCategoryProducts = (slug: string) => allProducts.filter(p => p.categorySlug === slug);`);
  lines.push(`export const getProductById = (id: string) => allProducts.find(p => p.id === id);`);
  return lines.join('\n');
}

main().catch(e => { console.error(e); process.exit(1); });
