import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";

const root = path.resolve(import.meta.dirname, "..");
const imageSurfaces = [
  "app/page.tsx",
  "app/cart/page.tsx",
  "app/gear-guide/page.tsx",
  "app/product/[id]/ProductDetailClient.tsx",
  "components/cart/CartDrawer.tsx",
  "components/product/ProductCard.tsx",
];

test("image surfaces use Next Image rather than native img tags", () => {
  for (const relativePath of imageSurfaces) {
    const source = fs.readFileSync(path.join(root, relativePath), "utf8");
    assert.match(source, /from ["']next\/image["']/,
      `${relativePath} should import next/image`);
    assert.doesNotMatch(source, /<img\b/,
      `${relativePath} should not render a native img tag`);
  }
});

test("Next image optimization only permits Shopify CDN product images", () => {
  const config = fs.readFileSync(path.join(root, "next.config.ts"), "utf8");
  assert.match(config, /hostname:\s*["']cdn\.shopify\.com["']/);
  assert.match(config, /hostname:\s*["']\*\*\.cdn\.shopify\.com["']/);
  assert.doesNotMatch(config, /unoptimized:\s*true/);
  assert.match(config, /loader:\s*["']custom["']/);
  assert.match(config, /loaderFile:\s*["']\.\/lib\/shopify-image-loader\.ts["']/);

  const loaderPath = path.join(root, "lib/shopify-image-loader.ts");
  assert.ok(fs.existsSync(loaderPath), "Shopify image loader should exist");
  const loader = fs.readFileSync(loaderPath, "utf8");
  assert.match(loader, /searchParams\.set\(["']width["']/);
});

test("product route uses Next 15 asynchronous params", () => {
  const source = fs.readFileSync(path.join(root, "app/product/[id]/page.tsx"), "utf8");
  assert.match(source, /params:\s*Promise<\{\s*id:\s*string\s*\}>/);
  assert.match(source, /const\s+\{\s*id\s*\}\s*=\s*await\s+params/);
});

test("the product gallery preloads its primary image", () => {
  const source = fs.readFileSync(path.join(root, "app/product/[id]/ProductDetailClient.tsx"), "utf8");
  assert.match(source, /<Image\s+src=\{product\.images\[selectedImage\] \|\| product\.images\[0\]\}[\s\S]*?\bpriority\b/);
});

test("homepage uses a local, product-relevant GameForge campaign image", () => {
  const source = fs.readFileSync(path.join(root, "app/page.tsx"), "utf8");
  const heroAsset = path.join(root, "public/images/marketing/gameforge-loadout-hero.png");
  const storyAsset = path.join(root, "public/images/marketing/gameforge-forge-story.png");

  assert.ok(fs.existsSync(heroAsset), "the selected desktop-loadout hero asset should be checked into the project");
  assert.ok(fs.existsSync(storyAsset), "the supporting campaign asset should be checked into the project");
  assert.match(source, /gameforge-loadout-hero\.png/);
  assert.match(source, /gameforge-forge-story\.png/);
  assert.match(source, /<Image\s+src=\{heroLoadout\}[\s\S]*?\bpriority\b/);
});

test("homepage fill images have positioned image frames", () => {
  const source = fs.readFileSync(path.join(root, "app/page.tsx"), "utf8");
  assert.match(source, /<div className="relative aspect-\[16\/10\] overflow-hidden bg-\[var\(--bg-secondary\)\]">/,
    "guide card images using fill should have a relative frame");
});

test("marketing assets remain compatible with the custom Shopify image loader", () => {
  const loader = fs.readFileSync(path.join(root, "lib/shopify-image-loader.ts"), "utf8");
  assert.match(loader, /src\.startsWith\(["']\/["']\)/,
    "local Next static assets should bypass the remote Shopify URL transformer");
  assert.match(loader, /localUrl\.searchParams\.set\(["']width["'],\s*String\(width\)\)/,
    "local marketing assets should still provide a width-aware loader URL");
  assert.match(loader, /return `\$\{localUrl\.pathname\}\$\{localUrl\.search\}`/,
    "local asset URLs should remain relative to the current site");
});

test("payment methods use maintained brand icons in one consistent mark system", () => {
  const source = fs.readFileSync(path.join(root, "components/ui/PaymentIcons.tsx"), "utf8");
  assert.match(source, /from ["']react-icons\/si["']/);
  for (const brand of ["SiVisa", "SiMastercard", "SiAmericanexpress", "SiDiscover", "SiPaypal", "SiApplepay"]) {
    assert.match(source, new RegExp(`\\b${brand}\\b`));
  }
  assert.match(source, /payment-mark/);
  assert.doesNotMatch(source, /<svg\b/,
    "payment logos should come from a maintained icon library rather than hand-drawn SVGs");
});
