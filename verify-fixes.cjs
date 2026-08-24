const fs = require('fs');
const c = fs.readFileSync('D:/site-factory/sites/site-012-gaming-peripherals/nextjs/lib/data/products.ts', 'utf8');

console.log('=== Remaining issues check ===');
const lines = c.split('\n');
let frFound = false;
let numpadCatWrong = false;
let fakeLowPrice = false;

for (const l of lines) {
  if (l.includes('Aura V3') && (l.includes(' FR') || l.includes('-fr'))) frFound = true;
  if (l.includes('GMMK Numpad') && l.includes('mousepads-deskpads')) numpadCatWrong = true;
  if (l.includes('Anti-Slip Rubber Keyboard Feet Pads')) fakeLowPrice = true;
}

console.log('FR layout products remaining:', frFound);
console.log('Numpad miscategorized:', numpadCatWrong);
console.log('Fake low-price item remaining:', fakeLowPrice);

// Check low-price item
const lpIdx = c.indexOf("id:'gf-lp-1'");
if (lpIdx >= 0) {
  const chunk = c.substring(lpIdx, lpIdx + 300);
  const titleMatch = chunk.match(/title:"([^"]*)"/);
  console.log('Current low-price item:', titleMatch ? titleMatch[1] : 'unknown');
  
  // Check images - should NOT be keycap images
  const imgMatch = chunk.match(/images:\['([^']+)'/);
  if (imgMatch) {
    const img = imgMatch[1];
    const isKeycapImg = img.includes('Keycap') || img.includes('keycap');
    console.log('Low-price image URL:', img.substring(0, 80) + '...');
    console.log('Image is keycap-related (wrong):', isKeycapImg);
  }
}

// Category counts
console.log('\n=== Category counts ===');
['keycaps-switches', 'mousepads-deskpads', 'rgb-lighting', 'controller-grips', 'audio-accessories'].forEach(cat => {
  const re = new RegExp("categorySlug:'" + cat + "'", 'g');
  const n = (c.match(re) || []).length;
  console.log('  ' + cat + ':', n, n >= 20 ? 'OK' : 'WARN');
});

// $3.99-$6.99 items
const prices = c.match(/price:[0-9.]+/g).map(p => parseFloat(p.replace('price:', ''))).filter(p => p >= 3.99 && p <= 6.99);
console.log('\n$3.99-$6.99 items:', prices.length);
prices.sort((a, b) => a - b).forEach(p => console.log('  $' + p));

// Check remaining "Standard" materials
const standardMats = (c.match(/material:"Standard"/g) || []).length;
console.log('\nRemaining "Standard" materials:', standardMats);

// Check for any UK/DE/Nordic/FR in titles
const intlProducts = c.match(/title:"[^"]*(?: UK| DE| Nordic| FR| ISO)[^"]*"/g) || [];
console.log('International layout products:', intlProducts.length);
intlProducts.forEach(t => console.log('  ', t));
