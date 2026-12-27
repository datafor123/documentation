#!/usr/bin/env node
// The pages in other languages (zh/, es/, pt/, ja/): which are behind the English ones, and whether
// each is complete.
//
//   node scripts/check-translations.mjs es                              every Spanish page
//   node scripts/check-translations.mjs es Model/Query-Editor           one page (or several, or a folder: Model/)
//   node scripts/check-translations.mjs es --stamp Model/Query-Editor   say that the page matches the English one as it is now
//   node scripts/check-translations.mjs es --missing                    the English pages that have no Spanish one
//
// How the pages are written, and what `source` in their front matter is for: the README.md in each folder.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const LANGS = { zh: 'Chinese', es: 'Spanish', pt: 'Portuguese', ja: 'Japanese' };
const lang = process.argv[2], language = LANGS[lang];
if (!language) { console.error(`Say which language first: ${Object.keys(LANGS).join(', ')}`); process.exit(2); }
const OWN = path.join(ROOT, lang);
const EN = path.join(ROOT, 'docs');
const field = (text, name) => (text.match(new RegExp(`^${name}:\\s*(.+?)\\s*$`, 'm')) || [])[1]?.replace(/^["']|["']$/g, '');
// The website computes the same fingerprint (scripts/docs-transform.mjs there): change both or neither.
const sourceHash = (text) => createHash('sha1').update(text.replace(/\r\n/g, '\n').trim()).digest('hex').slice(0, 10);
// /documentation/Model/Query Editor/ is Model/Query-Editor; /api/… and /release/… keep their first part.
const address = (link) => {
  if (/^\/api\/(index\/?)?$/.test(link)) return 'api';
  if (/^\/release\/(new\/?)?$/.test(link)) return 'release';
  const part = link.match(/^\/(api|release)\//)?.[1];
  const rest = link.replace(/^\/(documentation|api|release)\//, '').replace(/\/+$/, '').trim().replace(/\s+/g, '-');
  return part ? `${part}/${rest}` : rest;
};
const walk = (dir) => (fs.existsSync(dir) ? fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : e.name.endsWith('.md') ? [path.join(dir, e.name)] : [])) : []);

const english = new Map();
for (const file of walk(EN)) {
  const text = fs.readFileSync(file, 'utf8'), link = field(text, 'permalink');
  if (link) english.set(address(link), text);
}

// What a page must still have. The text itself is written anew, not translated line by line, so
// paragraphs, lists and steps may be arranged differently: only a page that is much shorter is reported.
function parts(text) {
  const lines = text.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '').split(/\r?\n/);
  const p = { headings: [], fences: [], pictures: [], links: [], code: [], notes: [], rows: 0, items: 0, steps: 0 };
  let fence = null;
  for (const line of lines) {
    const f = line.match(/^\s*(`{3,}|~{3,})(.*)$/);
    if (f && !fence) { fence = [line.trim()]; continue; }
    if (fence) {
      if (f && f[1][0] === fence[0][0] && !f[2].trim()) { p.fences.push(fence.join('\n')); fence = null; } else fence.push(line);
      continue;
    }
    const h = line.match(/^(#{1,6})\s+\S/);
    if (h) p.headings.push(h[1].length);
    const n = line.match(/^:{3,}\s*(\w+)/);
    if (n) p.notes.push(n[1]);
    if (/^\s*\|/.test(line)) p.rows++;
    if (/^\s*[-*]\s/.test(line)) p.items++;
    if (/^\s*\d+\.\s/.test(line)) p.steps++;
    for (const m of line.matchAll(/<img\b[^>]*\bsrc="([^"]*)"/g)) p.pictures.push(m[1]);
    for (const m of line.matchAll(/(!?)\[(?:[^\]]|\\\])*\]\(([^)\s]+(?:\s[^)"]*)?)/g)) (m[1] ? p.pictures : p.links).push(m[2].trim());
    for (const m of line.matchAll(/(`+)(.+?)\1(?!`)/g)) p.code.push(m[2].trim());
  }
  return p;
}

const args = process.argv.slice(3), stamp = args.includes('--stamp');
const all = walk(OWN).filter((f) => path.basename(f) !== 'README.md').map((f) => path.relative(OWN, f).split(path.sep).join('/').replace(/\.md$/, '')).sort();
if (args.includes('--missing')) {
  const have = new Set(all), none = [...english.keys()].filter((name) => name && name !== 'welcome' && !have.has(name)).sort();
  console.log([...none, `${lang}: ${none.length} English pages have no ${language} page`].join('\n'));
  process.exit(0);
}
const wanted = args.filter((a) => !a.startsWith('--')).map((a) => a.replace(/\\/g, '/').replace(new RegExp(`^(.*/)?${lang}/`), '').replace(/\.md$/, ''));
const pages = wanted.length ? wanted.flatMap((a) => (a.endsWith('/') ? all.filter((name) => name.startsWith(a)) : [a])) : all;
let behind = 0, broken = 0;
// Interface messages the English pages set as code. A Spanish, Portuguese or Japanese page gives them as
// labels, in the product's own words for that language; the Chinese pages keep the English beside theirs.
const INTERFACE = /^(Answered from the analysis model|Also bound in:|Other models you can use:|Answer with ")/;
// What a reader types to the AI Agent (`Show monthly sales for last year.`) is in the reader's language too.
const TYPED = /^((Show|Rank|Compare|How|Why|Where|Which|Did|What|Please) [a-zA-Z].*|only East China|(stores|products) with .*|show it as .*|break it down .*|exclude returned .*)$/;
for (const name of pages) {
  const file = path.join(OWN, `${name}.md`), out = [];
  if (!fs.existsSync(file)) { console.log(`${name}: there is no such ${language} page`); broken++; continue; }
  let text = fs.readFileSync(file, 'utf8');
  const source = english.get(name);
  if (!source) { console.log(`${name}: the English page is gone or has moved; rename or delete the ${language} one`); broken++; continue; }
  const e = parts(source), z = parts(text);
  for (const key of ['title', 'description']) if (field(source, key) && !field(text, key)) out.push(`no ${key} in the front matter`);
  if (e.headings.join() !== z.headings.join()) out.push(`headings differ: ${e.headings.join('')} in English, ${z.headings.join('')} here`);
  for (const key of ['rows', 'items', 'steps']) if (e[key] >= 4 && z.rows + z.items + z.steps < (e.rows + e.items + e.steps) * 0.7) { out.push(`${e.rows + e.items + e.steps} table rows, list items and steps in English, ${z.rows + z.items + z.steps} here: is something left out?`); break; }
  for (const [key, what] of [['pictures', 'picture'], ['links', 'link'], ['fences', 'code block'], ['code', 'inline code']]) {
    const have = new Set(z[key]);
    for (const x of new Set(e[key])) if (!have.has(x) && !(lang !== 'zh' && key === 'code' && (INTERFACE.test(x) || TYPED.test(x)))) out.push(`${what} missing: ${x.slice(0, 160)}`);
  }
  const known = new Set(e.links);
  for (const x of new Set(z.links)) if (!known.has(x) && !/^https?:/.test(x) && !english.has(address(x.split('#')[0]))) out.push(`link to a page that does not exist: ${x}`);
  const digits = (t) => new Set((t.replace(/^---[\s\S]*?\n---/, '').replace(/\]\([^)]*\)|<[^>]+>|^\s*\d+\.\s/gm, ' ').match(/\d[\d.,]*\d|\d/g) ?? []).map((n) => n.replace(lang === 'es' || lang === 'pt' ? /[.,]/g : /,/g, ''))); // 1,840.5 is 1.840,5 in Portuguese
  const mine = digits(text), lost = [...digits(source)].filter((n) => !mine.has(n));
  // A sentence left as the English page has it (names, field lists and interface labels aside).
  const prose = (t) => t.replace(/^---[\s\S]*?\n---/, '').replace(/^\s*(`{3,}|~{3,})[\s\S]*?^\s*\1\s*$/gm, '').split(/\r?\n/).map((l) => l.trim()).filter((l) => !/^(<div|<img|!\[|:::|\|[\s|:-]*$)/.test(l) && (l.replace(/`[^`]*`|\]\([^)]*\)|\*\*[^*]*\*\*/g, ' ').match(/[a-z]{2,}/g) ?? []).length >= 6);
  const theirs = new Set(prose(source));
  for (const l of prose(text)) if (theirs.has(l)) out.push(`still in English: ${l.slice(0, 120)}`);
  if (lost.length) out.push(`numbers in the English page only: ${lost.join(' ')}`);
  if (out.length) { broken++; console.log(`${name}:\n  ${out.join('\n  ')}`); }
  const hash = sourceHash(source);
  if (stamp) {
    text = /^source:.*$/m.test(text.split(/^---$/m)[1] ?? '') ? text.replace(/^source:.*$/m, `source: ${hash}`) : text.replace(/^---\r?\n/, `---\nsource: ${hash}\n`);
    fs.writeFileSync(file, text);
  } else if (field(text, 'source') !== hash) { behind++; console.log(`${name}: ${field(text, 'source') ? 'the English page has changed since' : 'not stamped yet'}`); }
}
console.log(`${lang}: ${pages.length} pages, ${broken} with something to look at, ${stamp ? 'all stamped' : `${behind} behind the English page`}`);
