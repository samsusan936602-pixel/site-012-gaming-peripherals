const fs = require('fs');
const path = require('path');

const productsPath = path.join(__dirname, 'lib', 'data', 'products.ts');
const content = fs.readFileSync(productsPath, 'utf8');

// Count products by looking for the object pattern
const productMatches = content.match(/^  \{ id:["']/gm);
const productCount = productMatches ? productMatches.length : 0;

// Count by category
const cats = ['keycaps-switches','mousepads-deskpads','rgb-lighting','controller-grips','audio-accessories'];
const catCounts = {};
cats.forEach(cat => {
  const re = new RegExp("categorySlug:[\"']" + cat + "[\"']", 'g');
  catCounts[cat] = (content.match(re) || []).length;
});

const checks = {
  'Product count >= 80': productCount >= 80,
  'Each category >= 20': cats.every(c => catCounts[c] >= 20),
  'No Default Title': !content.includes('Default Title'),
  'No Unsplash': !content.includes('unsplash'),
  'All reviewCount:0': content.includes('reviewCount:0'),
  'Has SKU': content.includes('sku:'),
  'Has Specs': content.includes('specs:'),
  'Has Materials': content.includes('materials:'),
  'Has $4.99 item': content.includes('4.99') || content.includes('price:5,'),
  'No output:export': !content.includes("output: 'export'"),
  'Has Shopify CDN': content.includes('cdn.shopify.com'),
};

console.log('=== GameForge Product Audit ===');
console.log('Total products:', productCount);
cats.forEach(c => console.log('  ' + c + ': ' + catCounts[c] + ' ' + (catCounts[c] >= 20 ? 'OK' : 'WARN <20')));
console.log('');
Object.entries(checks).forEach(([k, v]) => console.log((v ? 'PASS' : 'FAIL') + ' ' + k));

// Check for image duplicates
const imgUrls = content.match(/https:\/\/cdn\.shopify\.com[^']*/g) || [];
const imgSet = new Set(imgUrls);
console.log('\nImage check: ' + imgUrls.length + ' total, ' + imgSet.size + ' unique, ' + (imgUrls.length - imgSet.size) + ' dups');

// Check layout.tsx for font loading
const layoutContent = fs.readFileSync(path.join(__dirname, 'app', 'layout.tsx'), 'utf8');
console.log('\nFont check:');
console.log('  next/font/google:', layoutContent.includes('next/font/google'));
console.log('  Chakra_Petch:', layoutContent.includes('Chakra_Petch'));
console.log('  Lexend:', layoutContent.includes('Lexend'));
console.log('  No <link> CDN:', !layoutContent.includes('<link'));

// Check globals.css
const cssContent = fs.readFileSync(path.join(__dirname, 'app', 'globals.css'), 'utf8');
console.log('\nCSS check:');
console.log('  @theme inline:', cssContent.includes('@theme inline'));
console.log('  prefers-reduced-motion:', cssContent.includes('prefers-reduced-motion'));
console.log('  cubic-bezier:', cssContent.includes('cubic-bezier'));
console.log('  20+ named classes:', (cssContent.match(/\.[a-z][-a-z0-9]+\s*\{/g) || []).length >= 20);

// Check Header
const headerContent = fs.readFileSync(path.join(__dirname, 'components', 'layout', 'Header.tsx'), 'utf8');
console.log('\nHeader check:');
console.log('  sticky:', headerContent.includes('sticky'));
console.log('  Has User icon:', headerContent.includes('User'));
console.log('  No social media:', !headerContent.includes('twitter') && !headerContent.includes('instagram') && !headerContent.includes('facebook'));

// Check Footer
const footerContent = fs.readFileSync(path.join(__dirname, 'components', 'layout', 'Footer.tsx'), 'utf8');
console.log('\nFooter check:');
console.log('  Has PaymentIcons:', footerContent.includes('PaymentIcons'));
console.log('  Has Do Not Sell link:', footerContent.includes('Do Not Sell') || footerContent.includes('ccpa'));
console.log('  Has Prop65 link:', footerContent.includes('prop65'));
console.log('  Has Cookie Policy link:', footerContent.includes('cookie-policy'));
console.log('  Has Accessibility link:', footerContent.includes('accessibility'));
console.log('  No social media:', !footerContent.includes('twitter') && !footerContent.includes('instagram') && !footerContent.includes('facebook'));

// Check CartDrawer
const cartContent = fs.readFileSync(path.join(__dirname, 'components', 'cart', 'CartDrawer.tsx'), 'utf8');
console.log('\nCartDrawer check:');
console.log('  Centered modal:', cartContent.includes('items-center') && cartContent.includes('justify-center'));
console.log('  Spring animation:', cartContent.includes('spring'));

// Check ProductCard
const pcContent = fs.readFileSync(path.join(__dirname, 'components', 'product', 'ProductCard.tsx'), 'utf8');
console.log('\nProductCard check:');
console.log('  h-full:', pcContent.includes('h-full'));
console.log('  flex-col:', pcContent.includes('flex-col'));
console.log('  mt-auto:', pcContent.includes('mt-auto'));
console.log('  find available variant:', pcContent.includes('find') && pcContent.includes('available'));

// Check checkout
const checkoutContent = fs.readFileSync(path.join(__dirname, 'app', 'checkout', 'page.tsx'), 'utf8');
const checkoutRequiresAuthentication = /useAuthStore|isAuthenticated|redirect\(\s*["']\/login|router\.(?:push|replace)\(\s*["']\/login/.test(checkoutContent);
console.log('\nCheckout check:');
console.log('  No demo text:', !checkoutContent.includes('demo') && !checkoutContent.includes('no payment') && !checkoutContent.includes('test mode'));
console.log('  Guest checkout:', !checkoutRequiresAuthentication);

// Check postcss.config.mjs
console.log('\nConfig check:');
console.log('  postcss.config.mjs exists:', fs.existsSync(path.join(__dirname, 'postcss.config.mjs')));
console.log('  next.config.ts exists:', fs.existsSync(path.join(__dirname, 'next.config.ts')));
console.log('  No output:export in next.config:', !fs.readFileSync(path.join(__dirname, 'next.config.ts'), 'utf8').includes("output: 'export'"));

// Policy page check
const policyPages = ['privacy', 'terms', 'shipping', 'returns', 'refund', 'warranty', 'accessibility', 'cookie-policy', 'prop65'];
console.log('\nPolicy pages:');
policyPages.forEach(p => {
  const exists = fs.existsSync(path.join(__dirname, 'app', p, 'page.tsx'));
  console.log('  /' + p + ': ' + (exists ? 'OK' : 'MISSING'));
});

// Check for physical address in policy pages
const address = '500 Madison Ave';
policyPages.forEach(p => {
  const fp = path.join(__dirname, 'app', p, 'page.tsx');
  if (fs.existsSync(fp)) {
    const has = fs.readFileSync(fp, 'utf8').includes(address) || fs.readFileSync(fp, 'utf8').includes('siteConfig.address');
    console.log('  /' + p + ' has address: ' + (has ? 'OK' : 'WARN'));
  }
});

console.log('\n=== Audit Complete ===');
