// Google Places API (New) backfill for the PAPAZ seed.
// Fills MISSING google rating + price_range (and review_count) on seed entries,
// using one Text Search call per restaurant. Never overwrites existing ratings
// or prices. Dry-run by default — prints proposed changes; pass --write to apply.
//
// SETUP:
//   1. Create a key: Google Cloud Console → enable "Places API (New)" → Credentials
//      → Create API key → (recommended) restrict it to Places API.
//   2. export GOOGLE_PLACES_API_KEY=xxxxx
//   3. Dry run:   node docs/research/places-backfill.mjs
//      Apply:     node docs/research/places-backfill.mjs --write
//      Options:   --max N (limit how many restaurants to process), --all (also
//                 refresh entries that already have a google rating/price).
//
// COST: Text Search (New) with the rating/price field mask is billed per request
// (~€0.03–0.04 each). ~230 entries ≈ a few euros, inside Google's monthly free credit.
import { readFileSync, writeFileSync } from 'node:fs';

const KEY = process.env.GOOGLE_PLACES_API_KEY;
if (!KEY) { console.error('Missing GOOGLE_PLACES_API_KEY env var. See the header of this file.'); process.exit(1); }

const args = process.argv.slice(2);
const WRITE = args.includes('--write');
const ALL = args.includes('--all');
const MAX = (() => { const i = args.indexOf('--max'); return i >= 0 ? parseInt(args[i + 1], 10) : Infinity; })();

const SEED = 'src/db/seeds/lisbon-restaurants.ts';
const marker = 'export const lisbonSeed: SeedRestaurant[] = ';
const src = readFileSync(SEED, 'utf8');
const idx = src.indexOf(marker);
const prefix = src.slice(0, idx + marker.length);
const seed = JSON.parse(src.slice(idx + marker.length).replace(/;\s*$/, '').trim());

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const norm = (s) => (s || '').toLowerCase().normalize('NFKD').replace(/[^a-z0-9]/g, '');
const PRICE_MAP = {
  PRICE_LEVEL_INEXPENSIVE: '€', PRICE_LEVEL_MODERATE: '€€', PRICE_LEVEL_EXPENSIVE: '€€€', PRICE_LEVEL_VERY_EXPENSIVE: '€€€€',
};
const FIELD_MASK = 'places.displayName,places.rating,places.userRatingCount,places.priceLevel,places.formattedAddress,places.location,places.primaryType';

async function searchPlace(r) {
  const area = r.zone || r.city || '';
  const textQuery = [r.name, area, r.country || 'Portugal'].filter(Boolean).join(', ');
  const res = await fetch('https://places.googleapis.com/v1/places:searchText', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Goog-Api-Key': KEY, 'X-Goog-FieldMask': FIELD_MASK },
    body: JSON.stringify({ textQuery, languageCode: 'pt-PT', regionCode: 'PT' }),
  });
  if (!res.ok) return { error: `HTTP ${res.status}: ${(await res.text()).slice(0, 120)}` };
  const j = await res.json();
  return { places: j.places || [] };
}

// Accept a hit only if its name plausibly matches and it is in Portugal (guard against mismatches).
function pickMatch(r, places) {
  const want = norm(r.name);
  for (const p of places) {
    const got = norm(p.displayName?.text || '');
    const addr = (p.formattedAddress || '').toLowerCase();
    const nameOk = got.includes(want) || want.includes(got) || want.slice(0, 6) === got.slice(0, 6);
    if (nameOk && /portugal/.test(addr)) return p;
  }
  return null;
}

const targets = seed.filter((r) => {
  const hasGoogle = (r.ratings || []).some((rt) => rt.source === 'google');
  return ALL || !hasGoogle || !r.price_range;
}).slice(0, MAX);

console.log(`${WRITE ? 'APPLY' : 'DRY-RUN'} — ${targets.length} restaurants to query (of ${seed.length})\n`);
let matched = 0, addedRating = 0, addedPrice = 0, noMatch = 0, errs = 0;
for (const r of targets) {
  try {
    const { places, error } = await searchPlace(r);
    if (error) { console.log(`  ERR  ${r.name}: ${error}`); errs++; await sleep(300); continue; }
    const p = pickMatch(r, places);
    if (!p) { console.log(`  miss ${r.name} (${r.zone || r.city}) — no confident match`); noMatch++; await sleep(150); continue; }
    matched++;
    const changes = [];
    const hasGoogle = (r.ratings || []).some((rt) => rt.source === 'google');
    if (typeof p.rating === 'number' && (ALL || !hasGoogle)) {
      const rating = { source: 'google', score: Math.round((p.rating * 10) / 5 * 100) / 100, max_score: 5 };
      if (typeof p.userRatingCount === 'number') rating.review_count = p.userRatingCount;
      if (WRITE) { r.ratings = (r.ratings || []).filter((rt) => rt.source !== 'google'); r.ratings.push(rating); }
      changes.push(`google ${p.rating}/5 (${p.userRatingCount ?? '?'})`); addedRating++;
    }
    const price = PRICE_MAP[p.priceLevel];
    if (price && (ALL || !r.price_range)) { if (WRITE) r.price_range = price; changes.push(`price ${price}`); addedPrice++; }
    console.log(`  ok   ${r.name} -> ${changes.join(', ') || '(nothing new)'}`);
    await sleep(150);
  } catch (e) { console.log(`  FAIL ${r.name}: ${e.message}`); errs++; await sleep(300); }
}

if (WRITE) { writeFileSync(SEED, prefix + JSON.stringify(seed, null, 2) + ';\n'); console.log('\nseed written.'); }
console.log(`\nmatched=${matched} +ratings=${addedRating} +prices=${addedPrice} noMatch=${noMatch} errors=${errs}  (${WRITE ? 'APPLIED' : 'dry-run — re-run with --write to apply'})`);
