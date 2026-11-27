import { readFileSync } from 'node:fs';
import { consensusScore, type SourceInput } from '../../src/scoring/consensus';

const SEED = 'src/db/seeds/lisbon-restaurants.ts';
const m = 'export const lisbonSeed: SeedRestaurant[] = ';
const s = readFileSync(SEED, 'utf8');
const seed: any[] = JSON.parse(s.slice(s.indexOf(m) + m.length).replace(/;\s*$/, '').trim());

// Cuisine is NOT a DB field; identify Japanese/sushi by name signal + curated known names.
const RE = /sushi|sashimi|omakase|izakaya|ramen|nikkei|teppan|robata|yakitori|donburi/i;
const KNOWN = new Set(['Kappo', 'Ryōshi', 'Yokocho', 'Katsu Asian Bistro']);
const RAMEN = new Set(['Ramen Joe', 'Yokocho']); // Japanese but ramen-focused, not sushi
const BISTRO = new Set(['Katsu Asian Bistro']); // pan-Asian / katsu, borderline

const rows = seed
  .filter((r) => RE.test(r.name) || KNOWN.has(r.name))
  .map((r) => {
    const srcs: SourceInput[] = (r.ratings ?? []).map((rt: any) => ({ source: rt.source, score: rt.score, reviewCount: rt.review_count ?? 0 }));
    const c = consensusScore(srcs, r.editorial);
    const loc = [r.zone, r.city].filter(Boolean).filter((v, i, a) => a.indexOf(v) === i).join(', ');
    const tag = BISTRO.has(r.name) ? ' [pan-Asian/katsu]' : RAMEN.has(r.name) ? ' [ramen]' : '';
    const star = r.editorial?.michelinStars ? ` ★${r.editorial.michelinStars}` : r.editorial?.inMichelinGuide ? ' (Michelin guide)' : '';
    return { name: r.name, score: c?.score ?? null, price: r.price_range ?? '—', loc: loc || '?', src: srcs.length, tag, star };
  })
  .sort((a, b) => (b.score ?? -1) - (a.score ?? -1));

console.log(`=== Sushi / Japanese restaurants in PAPAZ (${rows.length}) — ranked by consensus score ===`);
console.log('score  price  name  (location)  [notes]');
for (const r of rows) {
  console.log(`  ${r.score ?? 'n/a'}   ${r.price}   ${r.name}${r.star}  (${r.loc})${r.tag}${r.score == null ? '  [unscored]' : ''}`);
}
const noPrice = rows.filter((r) => r.price === '—').length;
console.log(`\nwith price: ${rows.length - noPrice}/${rows.length}  |  unscored: ${rows.filter((r) => r.score == null).length}`);
