// Appends the Nov-2026 batch of confirmed new restaurants to the seed.
// Ratings are web-researched (source-cited) and normalized to the seed's 0-10
// axis exactly like bake-scores.mjs: score = raw * 10 / scale, max_score = scale.
// Coordinates filled here where research found them; the rest are left null for
// geocode-new.mjs to resolve via Nominatim. Idempotent-ish: refuses to add a
// name that already exists (case-insensitive). Run: node docs/research/add-nov2026.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const SEED = 'src/db/seeds/lisbon-restaurants.ts';
const marker = 'export const lisbonSeed: SeedRestaurant[] = ';
const src = readFileSync(SEED, 'utf8');
const i = src.indexOf(marker);
if (i < 0) throw new Error('seed export not found');
const prefix = src.slice(0, i + marker.length);
const seed = JSON.parse(src.slice(i + marker.length).replace(/;\s*$/, '').trim());

const norm = (s) => (s || '').toLowerCase().normalize('NFKD').replace(/[^a-z0-9]/g, '');
const existing = new Set(seed.map((r) => norm(r.name)));

const NEW = [
  { name: 'Courage Bistro', category: 'other', zone: 'Picoas', city: 'Lisbon', region: 'lisbon-city', country: 'Portugal', price_range: '€€',
    ratings: [{ source: 'google', raw: 4.8, scale: 5 }] },
  { name: 'Meet by Franguia', category: 'other', zone: 'Massamá', city: 'Queluz', region: 'portugal-other', country: 'Portugal', price_range: '€€',
    latitude: 38.7522678, longitude: -9.2774335,
    ratings: [{ source: 'google', raw: 4.5, scale: 5 }, { source: 'tripadvisor', raw: 4.4, scale: 5, count: 77 }] },
  { name: 'Marítima de Xabregas', category: 'marisqueira', zone: 'Xabregas', city: 'Lisbon', region: 'lisbon-city', country: 'Portugal',
    latitude: 38.7266232, longitude: -9.1105785,
    ratings: [{ source: 'google', raw: 4.1, scale: 5, count: 1387 }, { source: 'tripadvisor', raw: 3.8, scale: 5, count: 213 }] },
  { name: 'Chico Elias', category: 'tasca', zone: 'Tomar', city: 'Tomar', region: 'portugal-other', country: 'Portugal',
    latitude: 39.5953832, longitude: -8.4214560,
    ratings: [{ source: 'google', raw: 4.5, scale: 5, count: 334 }, { source: 'tripadvisor', raw: 4.2, scale: 5, count: 174 }] },
  { name: 'Pigmeu', category: 'other', zone: 'Campo de Ourique', city: 'Lisbon', region: 'lisbon-city', country: 'Portugal',
    latitude: 38.7198970, longitude: -9.1647741, editorial: { inMichelinGuide: true },
    ratings: [{ source: 'google', raw: 4.6, scale: 5, count: 1596 }] },
  { name: 'Vela Latina', category: 'other', zone: 'Belém', city: 'Lisbon', region: 'lisbon-city', country: 'Portugal',
    latitude: 38.6928586, longitude: -9.2133215, ratings: [] },
  { name: 'Holy', category: 'other', zone: 'Baixa', city: 'Porto', region: 'portugal-other', country: 'Portugal', price_range: '€€',
    ratings: [{ source: 'google', raw: 4.9, scale: 5 }, { source: 'tripadvisor', raw: 4.8, scale: 5, count: 219 }] },
  { name: 'Delícia de Moscavide', category: 'marisqueira', zone: 'Moscavide', city: 'Moscavide', region: 'portugal-other', country: 'Portugal', price_range: '€€',
    ratings: [{ source: 'google', raw: 4.5, scale: 5 }, { source: 'tripadvisor', raw: 4.0, scale: 5, count: 37 }] },
];

const toRating = (r) => {
  const out = { source: r.source, score: Math.round((r.raw * 10) / r.scale * 100) / 100, max_score: r.scale };
  if (typeof r.count === 'number') out.review_count = r.count;
  return out;
};

let added = 0;
const skipped = [];
for (const n of NEW) {
  if (existing.has(norm(n.name))) { skipped.push(n.name); continue; }
  const entry = {
    name: n.name,
    category: n.category,
    zone: n.zone,
    city: n.city,
    region: n.region,
    country: n.country,
    ratings: (n.ratings || []).map(toRating),
  };
  if (n.price_range) entry.price_range = n.price_range;
  if (typeof n.latitude === 'number') { entry.latitude = n.latitude; entry.longitude = n.longitude; }
  if (n.editorial) entry.editorial = n.editorial;
  seed.push(entry);
  existing.add(norm(n.name));
  added++;
}

writeFileSync(SEED, prefix + JSON.stringify(seed, null, 2) + ';\n');
console.log(`added=${added}  skipped(existing)=${skipped.length}${skipped.length ? ' -> ' + skipped.join(', ') : ''}`);
console.log(`seed total now: ${seed.length}`);
const missingCoords = seed.filter((r) => r.latitude == null).map((r) => r.name);
console.log(`entries still missing coords: ${missingCoords.length} -> ${missingCoords.join(', ')}`);
