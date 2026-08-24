const https = require('https');
const http = require('http');

const stores = [
  'razer.com', 'steelseries.com', 'corsair.com', 'logitechg.com', 'hyperx.com',
  'pcgamingrace.com', 'drop.com', 'keychron.com', 'mechanicalkeyboards.com', 'nzxt.com',
  'elgato.com', 'wooting.io', 'xpg.com', 'pwnage.com', 'mountain.gg',
  'gamakay.com', 'akkogear.com', 'epomaker.com', 'ymdk.com', 'kprepublic.com',
  'gloriousgaming.com', 'wowpen.com', 'thunderx3.com', 'secretlab.co', 'autofull.com',
  'cherry.de', 'wiredkey.com', 'candykeys.com', 'novelkeys.com', 'divinikey.com',
  'mechsandco.com', 'kbdfans.com', 'flashquark.com', 'keygem.com', 'thekey.company'
];

async function probe(url) {
  return new Promise((resolve) => {
    const target = `https://${url}/products.json?limit=5&page=1`;
    const mod = target.startsWith('https') ? https : http;
    const req = mod.get(target, { timeout: 15000, headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
      let data = '';
      res.on('data', (c) => data += c);
      res.on('end', () => {
        let productCount = 0;
        let hasImages = false;
        try {
          const json = JSON.parse(data);
          if (json.products && Array.isArray(json.products)) {
            productCount = json.products.length;
            hasImages = json.products.some(p => p.images && p.images.length > 0);
          }
        } catch (e) {}
        resolve({ store: url, status: res.statusCode, count: productCount, hasImages, ok: res.statusCode === 200 && productCount > 0 });
      });
    });
    req.on('timeout', () => { req.destroy(); resolve({ store: url, status: 'timeout', count: 0, hasImages: false, ok: false }); });
    req.on('error', (e) => resolve({ store: url, status: 'error:' + e.message, count: 0, hasImages: false, ok: false }));
  });
}

async function main() {
  console.log(`Probing ${stores.length} Shopify stores...\n`);
  const results = [];
  for (const s of stores) {
    const r = await probe(s);
    results.push(r);
    const tag = r.ok ? '✅' : '❌';
    console.log(`${tag} ${r.store}: ${r.status} (${r.count} products, images: ${r.hasImages})`);
    await new Promise(r => setTimeout(r, 2000));
  }
  const working = results.filter(r => r.ok);
  console.log(`\n=== ${working.length} working stores ===`);
  working.forEach(r => console.log(`  ${r.store}: ${r.count} products`));
}

main();