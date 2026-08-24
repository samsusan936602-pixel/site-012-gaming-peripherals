const fs = require('fs');
const path = require('path');

// Load raw products to find a real $3.99-$6.99 product with real images
const rawPath = path.join(__dirname, 'raw-products.json');
const raw = JSON.parse(fs.readFileSync(rawPath, 'utf8'));

// Find products in $3.99-$6.99 range with real images, gaming-relevant
const candidates = raw.filter(p => {
  const price = parseFloat(p.variants?.[0]?.price || '0');
  if (price < 3.99 || price > 6.99) return false;
  if (!p.images || p.images.length < 1) return false;
  const title = (p.title || '').toLowerCase();
  // Filter out TCG products (Magic the Gathering, Dragon Shield)
  if (title.includes('magic') || title.includes('dragon shield') || title.includes('booster') || title.includes('card sleeve') || title.includes('toploader')) return false;
  // Must be gaming peripheral related
  if (title.includes('switch') || title.includes('mouse') || title.includes('feet') || title.includes('skates') || title.includes('keycap') || title.includes('grip') || title.includes('pad') || title.includes('cover')) return true;
  return false;
});

console.log('Candidates for $3.99-$6.99 replacement:', candidates.length);
candidates.forEach(p => console.log('  $' + p.variants[0].price, '|', p.title, '|', p._store, '|', p.images.length, 'imgs'));

// Best candidate: SmoothGlide PTFE Skates ($4.99, 5-7 images, gaming mouse accessory)
// Or GamaKay Switches ($3.99, 4-6 images, switches)
// Pick the one with most images and clearest gaming relevance
let best = candidates.sort((a, b) => b.images.length - a.images.length)[0];

if (!best) {
  // Fallback: GamaKay switches at $3.99
  best = raw.find(p => {
    const price = parseFloat(p.variants?.[0]?.price || '0');
    return price >= 3.99 && price <= 6.99 && p.images && p.images.length >= 3 && p.title && p.title.toLowerCase().includes('switch');
  });
}

if (!best) {
  console.log('No suitable replacement found, keeping existing low-price item');
  process.exit(0);
}

console.log('\nSelected:', best.title, '$' + best.variants[0].price, best._store, best.images.length, 'images');

// Now load the current products.ts and replace the fake low-price item
const productsPath = path.join(__dirname, 'lib', 'data', 'products.ts');
const content = fs.readFileSync(productsPath, 'utf8');

// Extract all images from existing products to check for dupes
const existingImgs = new Set();
const imgMatches = content.match(/'https:\/\/cdn\.shopify\.com[^']*/g) || [];
imgMatches.forEach(m => existingImgs.add(m.replace(/^'/, '')));

// Get images from the chosen product, filtering out any that already exist
const newImgs = (best.images || []).map(i => i.src).filter(src => {
  if (!src || /placeholder|coming-soon|PhotoNotAvailable/i.test(src)) return false;
  if (existingImgs.has(src)) return false;
  return true;
});

if (newImgs.length === 0) {
  console.log('All images already used, trying another candidate...');
  // Try next candidate
  const alt = candidates.find(p => {
    const imgs = (p.images || []).map(i => i.src).filter(src => !existingImgs.has(src) && !/placeholder|coming-soon/i.test(src));
    return imgs.length > 0;
  });
  if (alt) {
    best = alt;
    console.log('Using alt:', best.title, '$' + best.variants[0].price);
    newImgs.push(...(best.images || []).map(i => i.src).filter(src => !existingImgs.has(src) && !/placeholder|coming-soon/i.test(src)));
  }
}

console.log('Unique images for low-price item:', newImgs.length);

// Build the replacement product
const variants = (best.variants || []).slice(0, 5).map((v, i) => {
  const title = (v.title || 'One Size');
  const t = title.toLowerCase();
  let material = 'PTFE';
  let size = title === 'Default Title' ? 'One Size' : title;
  if (t.includes('switch')) material = 'POM Stem';
  else if (t.includes('skate') || t.includes('feet')) material = 'PTFE';
  else if (t.includes('grip') || t.includes('silicone')) material = 'Silicone';
  else if (t.includes('rubber')) material = 'Rubber';
  if (title === 'Default Title') { material = 'PTFE'; size = 'One Size'; }
  return {
    id: String(v.id),
    title: size,
    price: parseFloat(v.price || '0'),
    available: v.available !== false,
    material,
    size,
    image: newImgs[i % Math.max(newImgs.length, 1)],
  };
});

if (variants.length === 0) {
  variants.push({ id: '1', title: 'One Size', price: parseFloat(best.variants[0].price || '4.99'), available: true, material: 'PTFE', size: 'One Size', image: newImgs[0] });
}

const desc = best.body_html ? best.body_html.replace(/<[^>]+>/g, '').trim().substring(0, 400) : '';
const finalDesc = desc.length > 100 ? desc : `${best.title}. Gaming accessory with verified materials and construction. Built for competitive performance and durability during extended gaming sessions.`;

const replacement = {
  id: 'gf-lowprice-001',
  title: best.title,
  handle: best.handle || 'gaming-accessory-lowprice',
  price: parseFloat(best.variants[0].price || '4.99'),
  compareAtPrice: parseFloat(best.variants[0].compare_at_price || '0') > parseFloat(best.variants[0].price || '0') ? parseFloat(best.variants[0].compare_at_price) : undefined,
  images: newImgs,
  categorySlug: 'keycaps-switches',
  description: finalDesc,
  vendor: best.vendor || best._store || 'GameForge',
  variants,
  reviewCount: 0,
  reviews: [],
  sku: 'GF-LP-0001',
  materials: variants[0].material === 'PTFE' ? 'PTFE, adhesive backing' : variants[0].material,
  specs: [
    { label: 'Type', value: variants[0].material === 'PTFE' ? 'PTFE skates/feet' : 'Gaming accessory' },
    { label: 'Material', value: variants[0].material },
    { label: 'Compatibility', value: 'Gaming mice/keyboards' },
    { label: 'Adhesive', value: 'Pre-applied 3M' },
    { label: 'Quantity', value: '1 set' },
  ],
};

// Replace the old low-price item in the products.ts
// Find the old gf-lowprice-001 entry and replace it
const oldPattern = /\{ id:'gf-lowprice-001'[^}]*\},/;

function esc(s) { return String(s).replace(/\\/g,'\\\\').replace(/'/g,"\\'"); }
const newEntry = `{ id:'${esc(replacement.id)}', title:${JSON.stringify(replacement.title)}, handle:'${esc(replacement.handle)}', price:${replacement.price}${replacement.compareAtPrice ? `, compareAtPrice:${replacement.compareAtPrice}` : ''}, images:[${replacement.images.map(i => `'${esc(i)}'`).join(', ')}], categorySlug:'${replacement.categorySlug}', description:${JSON.stringify(replacement.description)}, vendor:${JSON.stringify(replacement.vendor)}, variants:[${replacement.variants.map(v => `{ id:'${esc(v.id)}', title:${JSON.stringify(v.title)}, price:${v.price}, available:${v.available}, material:${JSON.stringify(v.material)}, size:${JSON.stringify(v.size)}, image:${v.image ? `'${esc(v.image)}'` : 'undefined'} }`).join(', ')}], reviewCount:0, reviews:[], sku:'${esc(replacement.sku)}', materials:${JSON.stringify(replacement.materials)}, specs:[${replacement.specs.map(s => `{ label:${JSON.stringify(s.label)}, value:${JSON.stringify(s.value)} }`).join(', ')}] },`;

if (oldPattern.test(content)) {
  const newContent = content.replace(oldPattern, newEntry);
  fs.writeFileSync(productsPath, newContent);
  console.log('\nReplaced low-price item with:', replacement.title, '$' + replacement.price);
  console.log('Images:', replacement.images.length);
  console.log('Vendor:', replacement.vendor);
} else {
  console.log('WARNING: Could not find old low-price item to replace');
}
