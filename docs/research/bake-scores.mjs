// Bake researched ratings (out*.json) into the current seed, in place, WITHOUT
// disturbing coordinates or already-scored entries. Mirrors gen_seed.py's
// score conversion: seed rating score = raw * 10/maxScale, max_score recorded.
// Run: node docs/research/bake-scores.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const SEED = 'src/db/seeds/lisbon-restaurants.ts';
const marker = 'export const lisbonSeed: SeedRestaurant[] = ';

const norm = (s) => (s || '').toLowerCase().normalize('NFKD').replace(/[^a-z0-9]/g, '');
const src = readFileSync(SEED, 'utf8');
const i = src.indexOf(marker);
const prefix = src.slice(0, i + marker.length);
const seed = JSON.parse(src.slice(i + marker.length).replace(/;\s*$/, '').trim());

// Load research results.
const research = new Map();
for (let b = 1; b <= 8; b++) {
  try {
    const arr = JSON.parse(readFileSync(`/tmp/papaz-batches/out${b}.json`, 'utf8'));
    for (const r of arr) if (r && r.name) research.set(norm(r.name), r);
  } catch (e) {
    console.log('skip batch', b, e.message);
  }
}

const SCALES = { google: 5, tripadvisor: 5, opentable: 5, thefork: 10 };
const toRatings = (r) => {
  const out = [];
  for (const [source, mx] of Object.entries(SCALES)) {
    const e = r[source];
    if (e && typeof e.score === 'number') {
      const rating = { source, score: Math.round((e.score * 10) / mx * 100) / 100, max_score: mx };
      if (typeof e.count === 'number') rating.review_count = e.count;
      out.push(rating);
    }
  }
  return out;
};
const editorialOf = (r) => {
  const e = r.editorial || {};
  const keep = {};
  for (const k of ['inMichelinGuide', 'michelinStars', 'bibGourmand', 'repsolSoles', 'timeOut', 'best101', 'pressMentions']) {
    if (e[k]) keep[k] = e[k];
  }
  return Object.keys(keep).length ? keep : null;
};

let scored = 0,
  editorialOnly = 0;
for (const entry of seed) {
  const already = entry.ratings && entry.ratings.length > 0;
  if (already) continue; // never overwrite an existing score
  const r = research.get(norm(entry.name));
  if (!r || !r.found) continue;
  const ratings = toRatings(r);
  const ed = editorialOf(r);
  if (ratings.length) {
    entry.ratings = ratings;
    if (ed) entry.editorial = { ...(entry.editorial || {}), ...ed };
    scored++;
  } else if (ed) {
    entry.editorial = { ...(entry.editorial || {}), ...ed };
    editorialOnly++;
  }
}

writeFileSync(SEED, prefix + JSON.stringify(seed, null, 2) + ';\n');
console.log(`baked: newly scored=${scored}, editorial-only added=${editorialOnly}`);
const total = seed.length;
const nowScored = seed.filter((r) => r.ratings && r.ratings.length > 0).length;
console.log(`seed now: ${nowScored}/${total} scored (${total - nowScored} unscored)`);
