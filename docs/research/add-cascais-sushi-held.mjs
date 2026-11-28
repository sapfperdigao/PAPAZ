// 5 Cascais-area sushi/Japanese restaurants held earlier for unconfirmed lunch,
// now added at user's request. Existence confirmed via OSM Nominatim (Sushissimo,
// Fuji Guia, Sushi del Mar, Sushi em tua casa?) or official site (Yakuza by Olivier).
// Lunch service is NOT a DB field and was NOT verifiable — stored as plain profile,
// unscored, no price (to be filled by the Places-API backfill). KURO + Supremo Sushi
// deliberately excluded (existence unconfirmable). Run: node docs/research/add-cascais-sushi-held.mjs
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
  { name: 'Sushissimo', zone: 'Cascais', city: 'Cascais', latitude: 38.698617, longitude: -9.421369 },
  { name: 'Fuji Guia', zone: 'Cascais', city: 'Cascais', latitude: 38.696873, longitude: -9.440133 },
  { name: 'Sushi del Mar', zone: 'Cascais', city: 'Cascais', latitude: 38.702337, longitude: -9.421610 },
  { name: 'Sushi em tua casa?', zone: 'Alcabideche', city: 'Alcabideche', latitude: 38.730840, longitude: -9.408830 },
  { name: 'Yakuza by Olivier', zone: 'Quinta da Marinha', city: 'Cascais', latitude: 38.7101349, longitude: -9.4606655 },
];

let added = 0; const skipped = [];
for (const n of NEW) {
  if (existing.has(norm(n.name))) { skipped.push(n.name); continue; }
  seed.push({ name: n.name, category: 'other', zone: n.zone, city: n.city, region: 'portugal-other', country: 'Portugal', ratings: [], latitude: n.latitude, longitude: n.longitude });
  existing.add(norm(n.name)); added++;
}

writeFileSync(SEED, prefix + JSON.stringify(seed, null, 2) + ';\n');
console.log(`added=${added} skipped=${skipped.length}${skipped.length ? ' -> ' + skipped.join(', ') : ''}  total=${seed.length}`);
