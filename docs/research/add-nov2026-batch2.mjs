// Second Nov-2026 batch: restaurants confirmed by the gap-fill v2 workflow
// (RestaurantGuru/TripAdvisor + adversarial verify). Same normalization as
// add-nov2026.mjs. Idempotent on name. Run: node docs/research/add-nov2026-batch2.mjs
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

// raw ratings: {source, raw, scale, count?}  (google/ta scale 5, thefork scale 10)
const NEW = [
  { name: 'Retrogusto 84', category: 'other', zone: 'Anjos', city: 'Lisbon', region: 'lisbon-city', country: 'Portugal', price_range: '€€',
    latitude: 38.723981, longitude: -9.133059,
    ratings: [{ source: 'google', raw: 4.7, scale: 5 }] },
  { name: 'Rugo Pasta Fresca', category: 'other', zone: 'Alvalade', city: 'Lisbon', region: 'lisbon-city', country: 'Portugal', price_range: '€€',
    latitude: 38.7502, longitude: -9.1373,
    ratings: [{ source: 'thefork', raw: 8.8, scale: 10, count: 26 }] },
  { name: 'Lupita Pizzaria', category: 'other', zone: 'Alvalade', city: 'Lisbon', region: 'lisbon-city', country: 'Portugal', price_range: '€€',
    latitude: 38.7538658, longitude: -9.1411036,
    ratings: [{ source: 'google', raw: 4.4, scale: 5, count: 293 }] },
  { name: "Hink's Deli", category: 'other', zone: 'Campo de Ourique', city: 'Lisbon', region: 'lisbon-city', country: 'Portugal', price_range: '€€',
    latitude: 38.7177842, longitude: -9.1623734, ratings: [] },
  // Eel house — the real venue is in Sarilhos Grandes (Montijo), not Alcochete as listed. Ratings left off (adversarial verify couldn't reconfirm the TA score).
  { name: 'Casa das Enguias', category: 'tasca', zone: 'Sarilhos Grandes', city: 'Montijo', region: 'portugal-other', country: 'Portugal',
    latitude: 38.6841802, longitude: -8.9527497, ratings: [] },
  // Japanese, Carnaxide (Oeiras). No coords from research -> geocode-new.mjs will fill. Unscored.
  { name: 'Asaki', category: 'other', zone: 'Carnaxide', city: 'Carnaxide', region: 'portugal-other', country: 'Portugal', ratings: [] },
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
  seed.push(entry); existing.add(norm(n.name)); added++;
}

writeFileSync(SEED, prefix + JSON.stringify(seed, null, 2) + ';\n');
console.log(`added=${added} skipped=${skipped.length}${skipped.length ? ' -> ' + skipped.join(', ') : ''}  total=${seed.length}`);
console.log('missing coords:', seed.filter((r) => r.latitude == null).map((r) => r.name).join(', ') || '(none)');
