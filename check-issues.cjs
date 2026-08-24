const fs = require('fs');
const p = 'D:/site-factory/sites/site-012-gaming-peripherals/nextjs/lib/data/products.ts';
const c = fs.readFileSync(p, 'utf8');

// Count sold out products (all variants unavailable)
const lines = c.split('\n').filter(l => l.trim().startsWith('{ id:'));
let totalProducts = lines.length;
let soldOutProducts = 0;
let soldOutDetails = [];

for (const line of lines) {
  const variants = line.match(/available:(true|false)/g) || [];
  const allFalse = variants.length > 0 && variants.every(v => v === 'available:false');
  if (allFalse) {
    soldOutProducts++;
    const titleMatch = line.match(/title:"([^"]*)"/);
    soldOutDetails.push(titleMatch ? titleMatch[1] : 'unknown');
  }
}

console.log('=== Sold Out Check ===');
console.log('Total products:', totalProducts);
console.log('Fully sold out:', soldOutProducts);
console.log('Available:', totalProducts - soldOutProducts);
console.log('\nSold out products:');
soldOutDetails.forEach(t => console.log('  SOLD OUT:', t));

// Check for products with empty images array
let emptyImgProducts = 0;
for (const line of lines) {
  const imgMatch = line.match(/images:\[([^\]]*)\]/);
  if (!imgMatch || imgMatch[1].trim() === '') {
    emptyImgProducts++;
    const titleMatch = line.match(/title:"([^"]*)"/);
    console.log('  NO IMAGES:', titleMatch ? titleMatch[1] : 'unknown');
  }
}
console.log('\nProducts with no images:', emptyImgProducts);

// Check for image reuse across products
const allImgs = new Map();
for (const line of lines) {
  const titleMatch = line.match(/title:"([^"]*)"/);
  const title = titleMatch ? titleMatch[1] : 'unknown';
  const imgMatch = line.match(/images:\[([^\]]+)\]/);
  if (!imgMatch) continue;
  const imgs = imgMatch[1].match(/"https:\/\/[^"]+"/g) || [];
  for (const img of imgs) {
    const url = img.replace(/"/g, '');
    if (allImgs.has(url)) {
      console.log('  DUP IMG:', url.substring(0, 80), '| used by:', allImgs.get(url), 'AND', title);
    } else {
      allImgs.set(url, title);
    }
  }
}
console.log('\nTotal unique images:', allImgs.size);

// Check for products with only 1 image
let singleImgProducts = 0;
for (const line of lines) {
  const imgMatch = line.match(/images:\[([^\]]+)\]/);
  if (imgMatch) {
    const count = (imgMatch[1].match(/https:\/\//g) || []).length;
    if (count === 1) {
      singleImgProducts++;
      const titleMatch = line.match(/title:"([^"]*)"/);
      // console.log('  1 IMG ONLY:', titleMatch ? titleMatch[1] : 'unknown');
    }
  }
}
console.log('\nProducts with only 1 image:', singleImgProducts);

// Check vendor distribution
const vendors = {};
for (const line of lines) {
  const vMatch = line.match(/vendor:"([^"]*)"/);
  if (vMatch) {
    vendors[vMatch[1]] = (vendors[vMatch[1]] || 0) + 1;
  }
}
console.log('\n=== Vendor distribution ===');
Object.entries(vendors).sort((a,b) => b[1] - a[1]).forEach(([k,v]) => console.log('  ' + k + ': ' + v));
