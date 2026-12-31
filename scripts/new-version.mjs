#!/usr/bin/env node
/**
 * Cut a new STED criteria version.
 *
 *   node scripts/new-version.mjs 2027.04 [--date 2027-04-01] [--build]
 *
 * Copies the current version folder to a new one, rewrites the version string
 * and the /criteria/<slug>/ links inside the copy, stamps the new publication
 * date, adds the sidebar entry, and updates the pages that name the current
 * version. The old version is never modified.
 */
import { cpSync, existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DOCS = join(ROOT, 'src', 'content', 'docs');
const CRITERIA = join(DOCS, 'criteria');

const args = process.argv.slice(2);
let version;
let published = new Date().toISOString().slice(0, 10);
let build = false;
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--date') published = args[++i];
  else if (args[i] === '--build') build = true;
  else if (!args[i].startsWith('--')) version = args[i];
}

if (!version || !/^\d{4}\.\d{2}$/.test(version)) {
  console.error('Usage: node scripts/new-version.mjs <YYYY.MM> [--date YYYY-MM-DD] [--build]');
  process.exit(1);
}

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'];
const longDate = (iso) => {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
};
const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const versions = readdirSync(CRITERIA)
  .filter(n => /^st-\d{4}\.\d{2}$/.test(n) && statSync(join(CRITERIA, n)).isDirectory())
  .sort();

if (versions.length === 0) {
  console.error(`No version folders found in ${relative(ROOT, CRITERIA)}`);
  process.exit(1);
}

const current = versions[versions.length - 1];
const target = `st-${version}`;

if (existsSync(join(CRITERIA, target))) {
  console.error(`${target} already exists — versions are never reused.`);
  process.exit(1);
}

const oldSlug = current.replace('.', '');
const newSlug = target.replace('.', '');

const src = join(CRITERIA, current);
const dest = join(CRITERIA, target);

const oldIndex = join(src, 'index.md');
const oldDate = existsSync(oldIndex)
  ? (readFileSync(oldIndex, 'utf8').match(/Published \*\*(\d{4}-\d{2}-\d{2})\*\*/) || [])[1]
  : undefined;
const oldDateLong = oldDate ? longDate(oldDate) : undefined;
const newDateLong = longDate(published);

// 1. copy the version folder and rewrite it
cpSync(src, dest, { recursive: true });

let changed = 0;
function rewrite(dir) {
  for (const entry of readdirSync(dir)) {
    const p = join(dir, entry);
    if (statSync(p).isDirectory()) { rewrite(p); continue; }
    if (!p.endsWith('.md')) continue;
    const before = readFileSync(p, 'utf8');
    let after = before
      .replaceAll(current, target)
      .replaceAll(oldSlug, newSlug);
    if (oldDate) after = after.replaceAll(oldDate, published);
    if (oldDateLong) after = after.replaceAll(oldDateLong, newDateLong);
    if (after !== before) { writeFileSync(p, after); changed++; }
  }
}
rewrite(dest);
console.log(`Created ${relative(ROOT, dest)} from ${current} (${changed} file(s) rewritten)`);

// 2. sidebar entry in astro.config.mjs
const configPath = join(ROOT, 'astro.config.mjs');
if (existsSync(configPath)) {
  let config = readFileSync(configPath, 'utf8');
  const re = new RegExp(`^.*directory:\\s*["']criteria/${escapeRe(current)}["'].*$`, 'm');
  if (re.test(config)) {
    config = config.replace(re, (line) => {
      const indent = line.match(/^\s*/)[0];
      return `${line}\n${indent}{ label: "${target}", items: [{ autogenerate: { directory: "criteria/${target}" } }] },`;
    });
    writeFileSync(configPath, config);
    console.log('Added sidebar entry to astro.config.mjs');
  } else {
    console.warn(`! No sidebar entry for criteria/${current} found in astro.config.mjs — add it by hand.`);
  }
}

// 3. pages that name the current version
for (const name of ['criteria.md', 'overview.md', 'rubric.md', 'methodology.md']) {
  const p = join(DOCS, name);
  if (!existsSync(p)) { console.warn(`! ${name} not found — skipped`); continue; }
  const before = readFileSync(p, 'utf8');
  let after = before
    .replaceAll(current, target)
    .replaceAll(oldSlug, newSlug);
  if (oldDateLong) after = after.replaceAll(oldDateLong, newDateLong);
  if (after !== before) { writeFileSync(p, after); console.log(`Updated ${name}`); }
}

// 4. corrections.md — description and report template only (the table keeps its history)
const corrPath = join(DOCS, 'corrections.md');
if (existsSync(corrPath)) {
  const before = readFileSync(corrPath, 'utf8');
  const after = before
    .replace(/(description: "How to report an error in STED )st-\d{4}\.\d{2}/, `$1${target}`)
    .replace(/(The version — `)st-\d{4}\.\d{2}(`)/, `$1${target}$2`);
  if (after !== before) { writeFileSync(corrPath, after); console.log('Updated corrections.md'); }
}

// 5. changelog entry at the top
const changelogPath = join(DOCS, 'changelog.md');
if (existsSync(changelogPath)) {
  const before = readFileSync(changelogPath, 'utf8');
  if (!before.includes(`## ${target} —`)) {
    const entry = `## ${target} — ${newDateLong}\n\n### Changed\n\n- <!-- describe what changed in this version -->\n\n`;
    writeFileSync(changelogPath, before.replace(/^## st-\d{4}\.\d{2}/m, (m) => `${entry}${m}`));
    console.log('Added changelog entry (fill in the bullet)');
  }
}

// 6. optional build
if (build) {
  console.log('\nRunning npm run build...');
  execSync('npm run build', { cwd: ROOT, stdio: 'inherit' });
}

console.log(`\nDone. Check /criteria/${newSlug}/ after deploying.`);
console.log('The copied rules are identical to the previous version — edit the weights, ceilings and text that change.');
