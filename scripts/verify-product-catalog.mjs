import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { products, productMessage } from '../src/data/products.ts';

// Independent source-code inventory, preserving leading zeroes from both workbooks.
const codes = '03839 09281 09695 09731 10413 11170 11207 11208 11223 11225 11226 11521 11536 11537 11538 11539 09698 09699 NB414 NB412 11534 11535 03145 01889 05755 CB168 WI452 WI443 WI444 10460 10863 11171 11232'.split(' ');
assert.deepEqual(products.map(p => p.code), codes);
assert.equal(new Set(codes).size, products.length);
const allowed = ['code', 'category', 'brand', 'model', 'storage', 'condition', 'variant', 'clarification', 'image'];
for (const product of products) {
  assert(Object.keys(product).every(key => allowed.includes(key)), 'Public catalog must use an explicit field allowlist');
  assert(product.image?.src.startsWith('/images/products/'), `${product.code}: local catalog image required`);
  assert(existsSync(new URL('../public' + product.image.src, import.meta.url)), `${product.code}: missing image file`);
  assert(product.image.alt.includes(product.model), `${product.code}: descriptive image alt required`);
}
for (const code of ['09281', '11207', '11208', '11536', '11537']) {
  const product = products.find(p => p.code === code);
  assert.equal(product.storage, undefined, `${code}: do not infer storage from inverted RAM/ROM`);
  assert(product.clarification);
}
const html = readFileSync(new URL('../dist/celulares-em-bombinhas/index.html', import.meta.url), 'utf8');
assert.equal((html.match(/data-product-code=/g) || []).length, 33);
assert(!/"price"|"offers"|R\$/.test(html), 'No published pricing or Offer schema');
assert(!/Violeta|Chumbo|Bege|Cinza|Branco|Preto/.test(html), 'No product colors');
for (const product of products) {
  assert(html.includes(`data-cta-context="${product.code}"`));
  assert(html.includes(encodeURIComponent(productMessage(product))));
}
assert.equal((html.match(/class="photo-placeholder"/g) || []).length, products.filter(p => !p.image).length);
console.log('Catalog OK: 33 source codes, messages, ambiguous variants, placeholders and public field allowlist.');
