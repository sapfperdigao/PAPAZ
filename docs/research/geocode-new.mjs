// Guarded geocoder: fills latitude/longitude ONLY for seed entries that are
// still missing coordinates. Leaves every already-geocoded entry untouched, so
// it will not disturb the existing hand-tuned pins. Mirrors geocode.mjs's
// Nominatim strategy (name+zone+city+country -> name+city+country -> city
// centroid). Polite: 1.1s between requests, custom User-Agent.
// Run: node docs/research/geocode-new.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const SEED = 'src/db/seeds/lisbon-restaurants.ts';
const UA = 'PAPAZ-restaurant-app/1.0 (personal project; geocode new entries)';
const SLEEP_MS = 1100;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function parseSeed(src) {
  const marker = 'export const lisbonSeed: SeedRestaurant[] = ';
  const i = src.indexOf(marker);
  if (i < 0) throw new Error('seed export not found');
  const prefix = src.slice(0, i + marker.length);
  const arrText = src.slice(i + marker.length).replace(/;\s*$/, '').trim();
  return { prefix, arr: JSON.parse(arrText) };
}

async function nominatim(q, cityFallback = false) {
  const url =
    'https://nominatim.openstreetmap.org/search?format=jsonv2&addressdetails=1&limit=1&q=' +
    encodeURIComponent(q);
  const res = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const j = await res.json();
  if (!j.length) return null;
  const hit = j[0];
  return {
    lat: parseFloat(hit.lat),
    lon: parseFloat(hit.lon),
    country: hit.address?.country ?? null,
    kind: cityFallback ? 'city' : 'precise',
  };
}

const EXPECTED = { Portugal: ['Portugal'], Spain: ['Spain', 'España'], UK: ['United Kingdom'] };
function countryOk(expected, got) {
  if (!expected || !got) return true;
  const allow = EXPECTED[expected];
  return allow ? allow.includes(got) : true;
}

async function geocodeOne(r) {
  const area = r.zone ?? r.city;
  try {
    const hit = await nominatim([r.name, area, r.city, r.country].filter(Boolean).join(', '));
    if (hit && countryOk(r.country, hit.country)) return hit;
  } catch (e) {
    /* fall through */
  }
  await sleep(SLEEP_MS);
  try {
    const hit = await nominatim([r.name, r.city, r.country].filter(Boolean).join(', '));
    if (hit && countryOk(r.country, hit.country)) return hit;
  } catch (e) {
    /* fall through */
  }
  return null;
}

const cityCache = new Map();
async function cityCentroid(r) {
  const key = `${r.city}|${r.country}`;
  if (cityCache.has(key)) return cityCache.get(key);
  let hit = null;
  try {
    hit = await nominatim([r.city, r.country].filter(Boolean).join(', '), true);
    if (hit && !countryOk(r.country, hit.country)) hit = null;
  } catch (e) {
    hit = null;
  }
  cityCache.set(key, hit);
  return hit;
}

const run = async () => {
  const src = readFileSync(SEED, 'utf8');
  const { prefix, arr } = parseSeed(src);
  const todo = arr.filter((r) => r.latitude == null || r.longitude == null);
  console.log(`geocoding ${todo.length} entries missing coords (of ${arr.length} total)…`);
  let precise = 0, city = 0, failed = 0;
  const failures = [];
  for (const r of todo) {
    let hit = await geocodeOne(r);
    await sleep(SLEEP_MS);
    if (!hit) {
      hit = await cityCentroid(r);
      await sleep(SLEEP_MS);
    }
    if (hit) {
      r.latitude = Math.round(hit.lat * 1e6) / 1e6;
      r.longitude = Math.round(hit.lon * 1e6) / 1e6;
      if (hit.kind === 'precise') precise++; else city++;
      console.log(`  ok  ${r.name} -> ${r.latitude},${r.longitude} (${hit.kind})`);
    } else {
      failed++;
      failures.push(`${r.name} (${r.city ?? '?'})`);
      console.log(`  FAIL ${r.name}`);
    }
  }
  writeFileSync(SEED, prefix + JSON.stringify(arr, null, 2) + ';\n');
  console.log(`\nDONE. precise=${precise} city=${city} failed=${failed}`);
  if (failures.length) console.log('FAILURES:\n' + failures.map((f) => '  - ' + f).join('\n'));
};

run().catch((e) => { console.error('geocode error:', e); process.exit(1); });
