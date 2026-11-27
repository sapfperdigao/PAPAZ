// Cascais ≤5km sushi/Japanese restaurants that serve lunch (verified via the
// cascais-sushi-lunch-5km workflow: Google hours / official site). Added with
// full profile. Ratings only where a source was citable; price only where
// verified. Same normalization as add-nov2026.mjs. Run: node docs/research/add-cascais-sushi.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const SEED = 'src/db/seeds/lisbon-restaurants.ts';
const marker = 'export const lisbonSeed: SeedRestaurant[] = ';
const src = readFileSync(SEED, 'utf8');
const i = src.indexOf(marker);
const prefix = src.slice(0, i + marker.length);
const seed = JSON.parse(src.slice(i + marker.length).replace(/;\s*$/, '').trim());
const norm = (s) => (s || '').toLowerCase().normalize('NFKD').replace(/[^a-z0-9]/g, '');
const existing = new Set(seed.map((r) => norm(r.name)));

const NEW = [
  { name: 'Takumi Concept Sushi', category: 'other', zone: 'Cascais', city: 'Cascais', region: 'portugal-other', country: 'Portugal', price_range: '€€',
    latitude: 38.6977649, longitude: -9.4206709,
    ratings: [{ source: 'tripadvisor', raw: 5.0, scale: 5, count: 2 }, { source: 'thefork', raw: 9.4, scale: 10 }] },
  { name: 'Izakaya', category: 'other', zone: 'Cascais', city: 'Cascais', region: 'portugal-other', country: 'Portugal',
    latitude: 38.6979305, longitude: -9.4219182, editorial: { inMichelinGuide: true }, ratings: [] },
  { name: 'Confraria Sushi', category: 'other', zone: 'Cascais', city: 'Cascais', region: 'portugal-other', country: 'Portugal',
    latitude: 38.6950344, longitude: -9.4204822, ratings: [] },
  { name: 'Sushi Toro', category: 'other', zone: 'Estoril', city: 'Estoril', region: 'portugal-other', country: 'Portugal',
    latitude: 38.7060581, longitude: -9.3989579,
    ratings: [{ source: 'tripadvisor', raw: 4.9, scale: 5, count: 79 }] },
  { name: 'Saiko', category: 'other', zone: 'Estoril', city: 'Estoril', region: 'portugal-other', country: 'Portugal',
    latitude: 38.7051936, longitude: -9.3972133, ratings: [] },
];

const toRating = (r) => {
  const out = { source: r.source, score: Math.round((r.raw * 10) / r.scale * 100) / 100, max_score: r.scale };
  if (typeof r.count === 'number') out.review_count = r.count;
  return out;
};

let added = 0; const skipped = [];
for (const n of NEW) {
  if (existing.has(norm(n.name))) { skipped.push(n.name); continue; }
  const entry = { name: n.name, category: n.category, zone: n.zone, city: n.city, region: n.region, country: n.country, ratings: (n.ratings || []).map(toRating) };
  if (n.price_range) entry.price_range = n.price_range;
  if (typeof n.latitude === 'number') { entry.latitude = n.latitude; entry.longitude = n.longitude; }
  if (n.editorial) entry.editorial = n.editorial;
  seed.push(entry); existing.add(norm(n.name)); added++;
}

writeFileSync(SEED, prefix + JSON.stringify(seed, null, 2) + ';\n');
console.log(`added=${added} skipped=${skipped.length}${skipped.length ? ' -> ' + skipped.join(', ') : ''}  total=${seed.length}`);
console.log('missing coords:', seed.filter((r) => r.latitude == null).map((r) => r.name).join(', ') || '(none)');
