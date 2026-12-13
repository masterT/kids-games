// ARASAAC pictograms (CC BY-NC-SA, Sergio Palao / Government of Aragon) for a game, in two steps.
// Needs network access to api.arasaac.org and static.arasaac.org: run it on your own computer.
//
//   npm run arasaac -- review <slug> [--limit 400]
//     Writes games/<slug>/review/arasaac.html: open it, uncheck what you don't want, press "Exporter".
//   npm run arasaac -- import <slug> <path/to/arasaac-kept.json>
//     Downloads the kept pictograms into games/<slug>/public/pictures/arasaac/ and adds them to pictures.json.
//
// Policy: docs/child-safety.md. Pictograms flagged sex or violence are never offered; every word goes through
// isBlocked; a parent reviews every picture before import.
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { createServer } from 'vite';
import { listGames, ROOT } from './lib.mjs';

const API = 'https://api.arasaac.org/v1';
const pictogramUrl = (id) => `https://static.arasaac.org/pictograms/${id}/${id}_300.png`;
const CACHE = join(ROOT, '.cache', 'arasaac-all-fr.json');
const WEEK_MS = 7 * 24 * 3600 * 1000;
const CREDITS = `# ARASAAC pictograms

Pictograms' author: Sergio Palao. Origin: ARASAAC (https://arasaac.org). License: CC BY-NC-SA 4.0.
Owner: Government of Aragón (Spain).

Non-commercial only. Remove this folder (and the arasaac/ codes in pictures.json) before any commercial use.
`;

const [command, slug, ...rest] = process.argv.slice(2);
const game = listGames().find((g) => g.slug === slug);
if (!game || !['review', 'import'].includes(command)) {
  console.error('Usage: npm run arasaac -- review <slug> [--limit 400]\n       npm run arasaac -- import <slug> <kept.json>');
  process.exit(1);
}
const picturesFile = join(game.dir, 'src', 'logic', 'pictures.json');
const pictures = JSON.parse(readFileSync(picturesFile, 'utf8'));

async function loadIsBlocked() {
  const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'silent' });
  const { isBlocked } = await vite.ssrLoadModule(join(ROOT, 'packages/lexicon-fr/src/index.ts'));
  await vite.close();
  return isBlocked;
}

async function loadAllPictograms() {
  if (process.env.ARASAAC_DUMP) return JSON.parse(readFileSync(process.env.ARASAAC_DUMP, 'utf8'));
  if (existsSync(CACHE) && Date.now() - statSync(CACHE).mtimeMs < WEEK_MS) return JSON.parse(readFileSync(CACHE, 'utf8'));
  console.log('Downloading the ARASAAC French catalog (a few MB)…');
  const response = await fetch(`${API}/pictograms/all/fr`);
  if (!response.ok) throw new Error(`ARASAAC API answered ${response.status} for ${API}/pictograms/all/fr`);
  const all = await response.json();
  mkdirSync(join(ROOT, '.cache'), { recursive: true });
  writeFileSync(CACHE, JSON.stringify(all));
  return all;
}

function assertShape(all) {
  const sample = Array.isArray(all) ? all[0] : undefined;
  const ok = sample && Number.isInteger(sample._id) && Array.isArray(sample.keywords) && typeof sample.sex === 'boolean'
    && typeof sample.violence === 'boolean';
  if (!ok) {
    console.error('The ARASAAC catalog does not look as expected. First entry:\n', JSON.stringify(sample, null, 2)?.slice(0, 800));
    process.exit(1);
  }
}

/** One candidate per French word: single common nouns, never flagged sex/violence, never blocked, no picture yet. */
function candidates(all, isBlocked, limit) {
  const byPopularity = [...all].sort((a, b) => (b.downloads ?? 0) - (a.downloads ?? 0));
  const seen = new Set(Object.keys(pictures));
  const out = [];
  for (const p of byPopularity) {
    if (p.sex !== false || p.violence !== false) continue;
    for (const k of p.keywords) {
      if (k.type !== undefined && k.type !== 2) continue; // 2 = common noun
      if (typeof k.keyword !== 'string' || !/^\p{L}{2,12}$/u.test(k.keyword)) continue;
      const word = k.keyword.toLocaleUpperCase('fr-CA').replaceAll('Œ', 'OE');
      if (seen.has(word) || isBlocked(word)) continue;
      seen.add(word);
      out.push({ word, id: p._id, categories: (p.categories ?? []).slice(0, 3) });
      break;
    }
    if (out.length >= limit) break;
  }
  return out;
}

function reviewPage(list) {
  const cards = list
    .map((c) => `<label class="card"><input type="checkbox" checked data-word="${c.word}" data-id="${c.id}">`
      + `<img loading="lazy" src="${pictogramUrl(c.id)}" alt=""><b>${c.word}</b><small>${c.categories.join(', ')}</small></label>`)
    .join('\n');
  return `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARASAAC — révision</title><style>
body{font-family:system-ui,sans-serif;margin:16px}header{position:sticky;top:0;background:#fff;padding:8px 0;display:flex;gap:8px;flex-wrap:wrap;align-items:center}
main{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:8px}
.card{border:2px solid #ccc;border-radius:12px;padding:8px;display:flex;flex-direction:column;align-items:center;gap:4px;cursor:pointer}
.card:has(input:not(:checked)){opacity:.35}img{width:110px;height:110px;object-fit:contain}small{color:#666;font-size:11px;text-align:center}
button{font-size:16px;padding:8px 12px}</style></head><body>
<header><b>${list.length} pictogrammes</b><span id="count"></span><input id="q" placeholder="Filtrer…">
<button id="none">Tout décocher</button><button id="all">Tout cocher</button><button id="export">Exporter</button></header>
<p>Décoche ce qui ne convient pas à une enfant de 5 ans, puis « Exporter ». Pictogrammes : Sergio Palao, ARASAAC, CC BY-NC-SA.</p>
<main>${cards}</main>
<script>
const boxes=[...document.querySelectorAll('input[type=checkbox]')];
const count=()=>{document.getElementById('count').textContent=boxes.filter(b=>b.checked).length+' gardés';};
boxes.forEach(b=>b.addEventListener('change',count));count();
document.getElementById('none').onclick=()=>{boxes.forEach(b=>b.checked=false);count();};
document.getElementById('all').onclick=()=>{boxes.forEach(b=>b.checked=true);count();};
document.getElementById('q').oninput=(e)=>{const q=e.target.value.toUpperCase();boxes.forEach(b=>b.closest('label').style.display=b.dataset.word.includes(q)?'':'none');};
document.getElementById('export').onclick=()=>{const kept=boxes.filter(b=>b.checked).map(b=>({word:b.dataset.word,id:Number(b.dataset.id)}));
const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(kept,null,2)],{type:'application/json'}));a.download='arasaac-kept.json';a.click();};
</script></body></html>`;
}

async function review() {
  const limitIndex = rest.indexOf('--limit');
  const limit = limitIndex >= 0 ? Number(rest[limitIndex + 1]) : 400;
  const all = await loadAllPictograms();
  assertShape(all);
  const list = candidates(all, await loadIsBlocked(), limit);
  const outDir = join(game.dir, 'review');
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'arasaac.html'), reviewPage(list));
  console.log(`${list.length} candidate(s) → games/${slug}/review/arasaac.html (open it in a browser)`);
}

async function importKept() {
  const keptFile = rest[0];
  if (!keptFile || !existsSync(keptFile)) {
    console.error('Give the arasaac-kept.json exported from the review page.');
    process.exit(1);
  }
  const isBlocked = await loadIsBlocked();
  const kept = JSON.parse(readFileSync(keptFile, 'utf8'));
  const outDir = join(game.dir, 'public', 'pictures', 'arasaac');
  mkdirSync(outDir, { recursive: true });
  let added = 0;
  for (const { word, id } of kept) {
    if (typeof word !== 'string' || !Number.isInteger(id) || isBlocked(word) || pictures[word]) continue;
    const file = join(outDir, `${id}.png`);
    if (!existsSync(file)) {
      const response = await fetch(pictogramUrl(id));
      if (!response.ok) {
        console.error(`Skipped ${word}: ${response.status} for pictogram ${id}`);
        continue;
      }
      writeFileSync(file, Buffer.from(await response.arrayBuffer()));
    }
    pictures[word] = `arasaac/${id}`;
    added++;
  }
  writeFileSync(join(outDir, 'CREDITS.md'), CREDITS);
  const sorted = Object.fromEntries(Object.entries(pictures).sort(([a], [b]) => a.localeCompare(b, 'fr')));
  writeFileSync(picturesFile, JSON.stringify(sorted, null, 2) + '\n');
  console.log(`Added ${added} ARASAAC picture(s). Make sure the credits line in src/i18n.ts mentions ARASAAC, then npm run verify.`);
}

await (command === 'review' ? review() : importKept());
