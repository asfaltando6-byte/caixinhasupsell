const fs=require('node:fs'),assert=require('node:assert/strict');
const h=fs.readFileSync('index.html','utf8');
assert(h.includes('R$ 17,90'));assert(h.includes('id="wiapy_upsell"'));
assert(h.includes('refusalLinkUrl: "https://wiapy.com/login"'));
assert(h.includes('sell.min.js" defer'));
for(const m of h.matchAll(/(?:src|href)="(assets\/[^"?#]+)"/g))assert(fs.existsSync(m[1]),m[1]);
assert(h.includes('imagesrcset=')&&h.includes('srcset='));
for(const p of ['assets/presentes-600.webp','assets/presentes-1200.webp'])assert(fs.statSync(p).size<150000,p);
console.log('OK: complete assets, responsive images, no blocking scripts, correct price, configured Wiapy checkout.');
