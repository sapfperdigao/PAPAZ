// Precision geocoder v2 for the PAPAZ seed. Improves on geocode.mjs by:
//  - also trying each restaurant's aliases (from eat-list-normalized.json),
//  - accepting a hit ONLY if it falls within ~20km of the restaurant's city
//    centroid (rejects right-country/wrong-place false matches),
//  - recording precise vs city-level per restaurant to a report file.
// Restaurants with no in-city hit keep their city centroid (honest fallback).
// Run: node docs/research/geocode2.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const SEED = 'src/db/seeds/lisbon-restaurants.ts';
const EATLIST = 'docs/research/eat-list-normalized.json';
const REPORT = 'docs/research/geocode-report.json';
const UA = 'PAPAZ-restaurant-app/1.0 (personal project; geocode precision pass)';
const SLEEP_MS = 1100;
const CITY_RADIUS_KM = 20;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function parseSeed(src) {
  const marker = 'export const lisbonSeed: SeedRestaurant[] = ';
  const i = src.indexOf(marker);
  const prefix = src.slice(0, i + marker.length);
  const arr = JSON.parse(src.slice(i + marker.length).replace(/;\s*$/, '').trim());
  return { prefix, arr };
}

function haversineKm(a, b) {
  const R = 6371;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLon = ((b.lon - a.lon) * Math.PI) / 180;
  const la1 = (a.lat * Math.PI) / 180;
  const la2 = (b.lat * Math.PI) / 180;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(la1) * Math.cos(la2) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

const queryCache = new Map();
async function nominatim(q) {
  if (queryCache.has(q)) return queryCache.get(q);
  const url =
    'https://nominatim.openstreetmap.org/search?format=jsonv2&addressdetails=1&limit=1&q=' +
    encodeURIComponent(q);
  let result = null;
  try {
    const res = await fetch(url, { headers: { 'User-Agent': UA } });
    if (res.ok) {
      const j = await res.json();
      if (j.length) result = { lat: parseFloat(j[0].lat), lon: parseFloat(j[0].lon) };
    }
  } catch (e) {
    /* network hiccup -> treat as miss */
  }
  queryCache.set(q, result);
  await sleep(SLEEP_MS);
  return result;
}

const cityCache = new Map();
async function cityCentroid(city, country) {
  const key = `${city}|${country}`;
  if (cityCache.has(key)) return cityCache.get(key);
  const hit = await nominatim([city, country].filter(Boolean).join(', '));
  cityCache.set(key, hit);
  return hit;
}

const run = async () => {
  const { prefix, arr } = parseSeed(readFileSync(SEED, 'utf8'));
  const eat = JSON.parse(readFileSync(EATLIST, 'utf8'));
  const aliasByName = new Map(eat.map((e) => [e.name, { aliases: e.aliases || [], area: e.area }]));

  let precise = 0,
    hood = 0,
    city = 0,
    failed = 0;
  const report = { precise: [], neighborhood: [], city: [], failed: [] };

  for (let i = 0; i < arr.length; i++) {
    const r = arr[i];
    const meta = aliasByName.get(r.name) || { aliases: [], area: r.zone };
    const area = meta.area || r.zone;
    const centroid = r.city ? await cityCentroid(r.city, r.country) : null;

    // Candidate queries, most specific first. Aliases included.
    const names = [r.name, ...meta.aliases];
    const queries = [];
    for (const nm of names) queries.push([nm, area, r.city, r.country].filter(Boolean).join(', '));
    for (const nm of names) queries.push([nm, r.city, r.country].filter(Boolean).join(', '));

    let chosen = null;
    for (const q of [...new Set(queries)]) {
      const hit = await nominatim(q);
      if (!hit) continue;
      // Accept only if within CITY_RADIUS_KM of the city centroid (or, if we have
      // no centroid, accept any hit as better than nothing).
      if (!centroid || haversineKm(hit, centroid) <= CITY_RADIUS_KM) {
        chosen = hit;
        break;
      }
    }

    // Neighbourhood fallback: when the exact spot can't be verified, pin it to its
    // district centroid (e.g. "Bairro Alto, Lisbon") rather than the whole-city
    // centre, so same-city spots spread across their actual areas.
    let nb = null;
    if (!chosen) {
      const nbName = r.zone || area;
      if (nbName && r.city && nbName.toLowerCase() !== r.city.toLowerCase()) {
        const nbHit = await cityCentroid(nbName, `${r.city}, ${r.country ?? ''}`);
        if (nbHit && (!centroid || haversineKm(nbHit, centroid) <= CITY_RADIUS_KM)) nb = nbHit;
      }
    }

    const put = (hit) => {
      r.latitude = Math.round(hit.lat * 1e6) / 1e6;
      r.longitude = Math.round(hit.lon * 1e6) / 1e6;
    };
    if (chosen) {
      put(chosen);
      precise++;
      report.precise.push(r.name);
    } else if (nb) {
      put(nb);
      hood++;
      report.neighborhood.push(`${r.name} (${r.zone || area}, ${r.city})`);
    } else if (centroid) {
      put(centroid);
      city++;
      report.city.push(`${r.name} (${r.city})`);
    } else {
      failed++;
      report.failed.push(`${r.name} (${r.city ?? '?'})`);
    }
    if ((i + 1) % 20 === 0 || i === arr.length - 1)
      console.log(
        `  ${i + 1}/${arr.length}  precise=${precise} hood=${hood} city=${city} failed=${failed}`,
      );
  }

  writeFileSync(SEED, prefix + JSON.stringify(arr, null, 2) + ';\n');
  writeFileSync(REPORT, JSON.stringify(report, null, 2) + '\n');
  console.log(`\nDONE. precise=${precise} hood=${hood} city=${city} failed=${failed}`);
};

run().catch((e) => {
  console.error('geocode2 error:', e);
  process.exit(1);
});
