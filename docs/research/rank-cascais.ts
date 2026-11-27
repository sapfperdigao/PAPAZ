import { readFileSync } from 'node:fs';
import { consensusScore, type SourceInput } from '../../src/scoring/consensus';

const SEED = 'src/db/seeds/lisbon-restaurants.ts';
const m = 'export const lisbonSeed: SeedRestaurant[] = ';
const s = readFileSync(SEED, 'utf8');
const seed: any[] = JSON.parse(s.slice(s.indexOf(m) + m.length).replace(/;\s*$/, '').trim());

const CLAT = 38.6979, CLON = -9.4215; // Cascais centre
const hav = (la: number, lo: number) => {
  const R = 6371, toR = (x: number) => (x * Math.PI) / 180;
  const dLa = toR(la - CLAT), dLo = toR(lo - CLON);
  const a = Math.sin(dLa / 2) ** 2 + Math.cos(toR(CLAT)) * Math.cos(toR(la)) * Math.sin(dLo / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
};

const rows = seed
  .filter((r) => r.latitude != null)
  .map((r) => {
    const km = hav(r.latitude, r.longitude);
    const srcs: SourceInput[] = (r.ratings ?? []).map((rt: any) => ({
      source: rt.source,
      score: rt.score,
      reviewCount: rt.review_count ?? 0,
    }));
    const c = consensusScore(srcs, r.editorial);
    return { name: r.name, zone: r.zone ?? r.city, km: +km.toFixed(1), score: c?.score ?? null, src: srcs.length };
  })
  .filter((r) => r.km <= 10)
  .sort((a, b) => (b.score ?? -1) - (a.score ?? -1));

const SUSHI = new Set(['Kappo', 'Genoma Sushi']); // Japanese/sushi among the in-range set
console.log('=== PAPAZ restaurants within 10km of Cascais, ranked by consensus score ===');
for (const r of rows) console.log(`  ${r.score ?? 'n/a'}  ${r.name}  (${r.zone}, ${r.km}km, ${r.src} src)`);
console.log('\n=== Sushi/Japanese subset ===');
for (const r of rows.filter((r) => SUSHI.has(r.name))) console.log(`  ${r.score ?? 'n/a'}  ${r.name}  (${r.zone}, ${r.km}km)`);
console.log('\n=== South Asian subset ===');
const sa = rows.filter((r) => /indian|nepal|masala|jaipur|maharaja|tandoor/i.test(r.name));
console.log(sa.length ? sa.map((r) => `  ${r.score} ${r.name}`).join('\n') : '  (none in the DB within 10km)');
