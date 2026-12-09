const fs=require('node:fs'),assert=require('node:assert/strict');
const h=fs.readFileSync('index.html','utf8');
assert(h.includes('R$ 17,90'));assert(h.includes('type="button" disabled'));
assert(h.includes('1yIMDAs7vyYzooqiYY0qzIbs2KV_UOY45'));assert(!h.includes('<script'));
for(const m of h.matchAll(/(?:src|href)="(assets\/[^"?#]+)"/g))assert(fs.existsSync(m[1]),m[1]);
assert(h.includes('imagesrcset=')&&h.includes('srcset='));
for(const p of ['assets/presentes-600.webp','assets/presentes-1200.webp'])assert(fs.statSync(p).size<150000,p);
console.log('OK: complete assets, responsive images, no blocking scripts, correct price, checkout pending.');
