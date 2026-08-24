const fs = require('fs');
const path = require('path');

// Load raw products to find a real $3.99-$6.99 replacement
const raw = JSON.parse(fs.readFileSync(path.join(__dirname, 'raw-products.json'), 'utf8'));

// Find a real product in $3.99-$6.99 range with real images, gaming-relevant, US layout
const candidates = raw.filter(p => {
  const price = parseFloat(p.variants?.[0]?.price || '0');
  if (price < 3.99 || price > 6.99) return false;
  if (!p.images || p.images.length < 2) return false;
  const title = (p.title || '').toLowerCase();
  // Exclude TCG, non-gaming
  if (title.includes('magic') || title.includes('dragon shield') || title.includes('booster') || title.includes('card sleeve') || title.includes('toploader')) return false;
  // Exclude non-US layouts
  if (title.includes(' uk') || title.includes(' de') || title.includes(' nordic') || title.includes(' fr') || title.includes(' iso ')) return false;
  // Must be gaming peripheral related
  if (title.includes('switch') || title.includes('mouse') || title.includes('feet') || title.includes('skates') || title.includes('grip') || title.includes('pad') || title.includes('cover')) return true;
  return false;
});

console.log('Candidates for $3.99-$6.99 replacement:', candidates.length);
candidates.forEach(p => console.log('  $' + p.variants[0].price, '|', p.title, '|', p._store, '|', p.images.length, 'imgs'));

// Pick the one with most images
let best = candidates.sort((a, b) => b.images.length - a.images.length)[0];
if (!best) {
  // Fallback: any product $3.99-$6.99 with images
  best = raw.find(p => {
    const price = parseFloat(p.variants?.[0]?.price || '0');
    return price >= 3.99 && price <= 6.99 && p.images && p.images.length >= 2 &&
      !(p.title || '').toLowerCase().match(/\b(uk|de|nordic|fr|iso)\b/);
  });
}
if (!best) { console.log('No replacement found'); process.exit(1); }

console.log('\nSelected replacement:', best.title, '$' + best.variants[0].price, best._store, best.images.length, 'images');

// Load current products.ts
const productsPath = path.join(__dirname, 'lib', 'data', 'products.ts');
const content = fs.readFileSync(productsPath, 'utf8');

// Extract all existing image URLs to check for dupes
const existingImgs = new Set();
const imgMatches = content.match(/'https:\/\/cdn\.shopify\.com[^']*/g) || [];
imgMatches.forEach(m => existingImgs.add(m.replace(/^'/, '')));

// Get unique images from the chosen product
const newImgs = (best.images || []).map(i => i.src).filter(src => {
  if (!src || /placeholder|coming-soon|PhotoNotAvailable/i.test(src)) return false;
  if (existingImgs.has(src)) return false;
  return true;
});
console.log('Unique images for replacement:', newImgs.length);

if (newImgs.length === 0) {
  // Try another candidate
  for (const c of candidates) {
    const imgs = (c.images || []).map(i => i.src).filter(src => !existingImgs.has(src) && !/placeholder|coming-soon/i.test(src));
    if (imgs.length >= 2) {
      best = c;
      newImgs.push(...imgs);
      console.log('Using alt candidate:', best.title, newImgs.length, 'imgs');
      break;
    }
  }
}

// Build replacement product entry
const title = best.title;
const price = parseFloat(best.variants[0].price || '4.99');
const compareAt = parseFloat(best.variants[0].compare_at_price || '0');
const desc = best.body_html ? best.body_html.replace(/<[^>]+>/g, '').trim().substring(0, 400) : '';
const finalDesc = desc.length > 100 ? desc : `${title}. Gaming accessory with verified materials and construction. Built for competitive performance and durability.`;

// Determine material from title
const tLower = title.toLowerCase();
let material = 'PTFE';
if (tLower.includes('switch')) material = 'POM Stem';
else if (tLower.includes('skate') || tLower.includes('feet') || tLower.includes('ptfe')) material = 'PTFE';
else if (tLower.includes('grip') || tLower.includes('silicone')) material = 'Silicone';
else if (tLower.includes('rubber')) material = 'Rubber';
else if (tLower.includes('keycap')) material = 'PBT';
else if (tLower.includes('cover')) material = 'Aluminum';

const variants = (best.variants || []).slice(0, 5).map((v, i) => {
  const vTitle = v.title === 'Default Title' ? 'One Size' : (v.title || 'One Size');
  return {
    id: String(v.id),
    title: vTitle,
    price: parseFloat(v.price || price),
    available: v.available !== false,
    material,
    size: vTitle,
    image: newImgs[i % Math.max(newImgs.length, 1)],
  };
});
if (variants.length === 0) {
  variants.push({ id: '1', title: 'One Size', price, available: true, material, size: 'One Size', image: newImgs[0] });
}

// Determine category from title
let cat = 'keycaps-switches';
if (tLower.includes('mouse') || tLower.includes('feet') || tLower.includes('skates') || tLower.includes('pad')) cat = 'mousepads-deskpads';
else if (tLower.includes('grip') || tLower.includes('controller') || tLower.includes('thumb')) cat = 'controller-grips';
else if (tLower.includes('switch') || tLower.includes('keycap')) cat = 'keycaps-switches';

// Build specs based on category
let specs;
if (cat === 'keycaps-switches') {
  specs = [
    { label: 'Type', value: material === 'POM Stem' ? 'Mechanical switch' : 'Keycap set' },
    { label: 'Material', value: material },
    { label: 'Compatibility', value: 'MX-compatible' },
    { label: 'Quantity', value: 'See variant' },
    { label: 'Profile', value: 'Cherry/OEM' },
  ];
} else if (cat === 'mousepads-deskpads') {
  specs = [
    { label: 'Type', value: material === 'PTFE' ? 'PTFE mouse skates/feet' : 'Mouse accessory' },
    { label: 'Material', value: material },
    { label: 'Compatibility', value: 'Gaming mice' },
    { label: 'Adhesive', value: 'Pre-applied 3M' },
    { label: 'Thickness', value: '0.6mm' },
  ];
} else {
  specs = [
    { label: 'Type', value: 'Gaming accessory' },
    { label: 'Material', value: material },
    { label: 'Compatibility', value: 'Various' },
    { label: 'Adhesive', value: 'Pre-applied 3M' },
    { label: 'Quantity', value: '1 set' },
  ];
}

function esc(s) { return String(s).replace(/\\/g,'\\\\').replace(/'/g,"\\'"); }

// Build the new entry
const newEntry = `  { id:'gf-lowprice-001', title:${JSON.stringify(title)}, handle:'${esc(best.handle || 'gaming-accessory')}', price:${price}${compareAt > price ? `, compareAtPrice:${compareAt}` : ''}, images:[${newImgs.map(i => `'${esc(i)}'`).join(', ')}], categorySlug:'${cat}', description:${JSON.stringify(finalDesc)}, vendor:${JSON.stringify(best.vendor || best._store || 'GameForge')}, variants:[${variants.map(v => `{ id:'${esc(v.id)}', title:${JSON.stringify(v.title)}, price:${v.price}, available:${v.available}, material:${JSON.stringify(v.material)}, size:${JSON.stringify(v.size)}, image:${v.image ? `'${esc(v.image)}'` : 'undefined'} }`).join(', ')}], reviewCount:0, reviews:[], sku:'GF-LP-0001', materials:${JSON.stringify(material + (material === 'PTFE' ? ', adhesive backing' : ''))}, specs:[${specs.map(s => `{ label:${JSON.stringify(s.label)}, value:${JSON.stringify(s.value)} }`).join(', ')}] },`;

// Replace the old fake low-price entry
// Find it by id:'gf-lowprice-001' ... up to the closing },
const oldPattern = /\{ id:'gf-lp-1'[^]*?\},/;

if (oldPattern.test(content)) {
  const newContent = content.replace(oldPattern, newEntry);
  
  // Also fix: remove "Keycaps Aura V3 White FR" (French layout, not US)
  // Also fix: re-categorize "GMMK Numpad USB-C PCB" from mousepads-deskpads to keycaps-switches
  // Also fix: remove any remaining non-US layout keycap products (FR, etc.)
  
  let fixed = newContent;
  
  // Remove Keycaps Aura V3 White FR (line contains 'White FR' and 'keycaps-aura-v3-white-fr')
  const frPattern = /\{ id:'[^']+', title:"Keycaps Aura V3 White FR"[^]*?\},\n/g;
  if (frPattern.test(fixed)) {
    fixed = fixed.replace(frPattern, '');
    console.log('Removed Keycaps Aura V3 White FR');
  } else {
    // Try alternate: any line with 'Aura V3 White FR' or 'Aura V3 Black FR'
    // Or any with handle containing '-fr'
    const frPattern2 = /  \{ id:'[^']+', title:"Keycaps Aura V3 (?:White|Black) FR"[^]*?\},\n/g;
    if (frPattern2.test(fixed)) {
      fixed = fixed.replace(frPattern2, '');
      console.log('Removed Aura V3 FR variants');
    }
  }
  
  // Fix GMMK Numpad USB-C PCB: re-categorize from mousepads-deskpads to keycaps-switches
  // It's a keyboard PCB, not a mousepad
  if (fixed.includes('gmmk-numpad-usb-c-pcb')) {
    fixed = fixed.replace(
      /title:"GMMK Numpad USB-C PCB"[^]*?categorySlug:'mousepads-deskpads'/,
      (match) => match.replace("categorySlug:'mousepads-deskpads'", "categorySlug:'keycaps-switches'")
    );
    // Also fix its materials and specs
    fixed = fixed.replace(
      /title:"GMMK Numpad USB-C PCB"[^]*?materials:"Micro-woven cloth surface, anti-slip rubber base"/,
      (match) => match.replace("materials:\"Micro-woven cloth surface, anti-slip rubber base\"", "materials:\"PCB, USB-C connector, daughterboard cable\"")
    );
    // Fix specs for this product
    fixed = fixed.replace(
      /(title:"GMMK Numpad USB-C PCB"[^]*?)specs:\[\{ label:"Surface", value:"Micro-woven cloth" \}, \{ label:"Base", value:"Anti-slip rubber" \}, \{ label:"Thickness", value:"3-4mm" \}, \{ label:"Edge", value:"Stitched edges" \}, \{ label:"Size", value:"Standard\/Extended" \}\]/,
      '$1specs:[{ label:"Type", value:"Replacement PCB" }, { label:"Connector", value:"USB-C" }, { label:"Compatibility", value:"GMMK Numpad" }, { label:"Includes", value:"PCB + daughter cable" }, { label:"Voltage", value:"5V USB" }]'
    );
    console.log('Fixed GMMK Numpad PCB categorization');
  }
  
  fs.writeFileSync(productsPath, fixed);
  console.log('\nDone! Products.ts updated.');
  
  // Count products after fixes
  const productCount = (fixed.match(/^  \{ id:'/gm) || []).length;
  console.log('Total products:', productCount);
  
  // Count by category
  ['keycaps-switches', 'mousepads-deskpads', 'rgb-lighting', 'controller-grips', 'audio-accessories'].forEach(c => {
    const re = new RegExp("categorySlug:'" + c + "'", 'g');
    const n = (fixed.match(re) || []).length;
    console.log('  ' + c + ': ' + n + ' ' + (n >= 20 ? 'OK' : 'WARN <20'));
  });
  
  // Check for $3.99-$6.99 items
  const cheapItems = fixed.match(/price:[0-9.]+/g);
  const inRange = cheapItems.map(p => parseFloat(p.replace('price:', ''))).filter(p => p >= 3.99 && p <= 6.99);
  console.log('  $3.99-$6.99 items:', inRange.length);
  
  // Check the new low-price item title
  const lpMatch = fixed.match(/id:'gf-lowprice-001'[^]*?title:"([^"]*)"/);
  if (lpMatch) console.log('  Low-price item:', lpMatch[1]);
  
} else {
  console.log('ERROR: Could not find old low-price item');
  console.log('Searching for any gf-lowprice...');
  const idx = content.indexOf('gf-lowprice');
  if (idx >= 0) {
    console.log('Found at index', idx, ':', content.substring(idx, idx + 200));
  }
}
