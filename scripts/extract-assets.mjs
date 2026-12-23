#!/usr/bin/env node
/**
 * Extracts all embedded base64 images (ASSETS + ERA_IMGS) from your standalone
 * nishinami_yosakoi_local_hd.html into public/images/ as real binary .jpg/.png files.
 *
 * Usage:
 *   1. Copy nishinami_yosakoi_local_hd.html into the project root (or pass its path)
 *   2. Run: npm run extract-assets
 *      or:  node scripts/extract-assets.mjs /path/to/nishinami_yosakoi_local_hd.html
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const inputArg = process.argv[2] || 'nishinami_yosakoi_local_hd.html';
const htmlPath = path.resolve(process.cwd(), inputArg);

if (!fs.existsSync(htmlPath)) {
  console.error(`[extract-assets] HTML file not found at: ${htmlPath}`);
  console.error('Place nishinami_yosakoi_local_hd.html in the project root or pass its path as an argument.');
  process.exit(1);
}

const html = fs.readFileSync(htmlPath, 'utf8');
const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/i);
if (!scriptMatch) {
  console.error('[extract-assets] Could not locate <script> block in HTML file.');
  process.exit(1);
}

const scriptBody = scriptMatch[1];
const assetsBlockMatch = scriptBody.match(/const\s+ASSETS\s*=\s*\{[\s\S]*?\};/);
const eraBlockMatch = scriptBody.match(/const\s+ERA_IMGS\s*=\s*\{[\s\S]*?\};/);

if (!assetsBlockMatch && !eraBlockMatch) {
  console.error('[extract-assets] Could not find ASSETS or ERA_IMGS declarations.');
  process.exit(1);
}

const sandbox = {};
vm.createContext(sandbox);
const codeToEval = [
  assetsBlockMatch ? assetsBlockMatch[0].replace(/^const\s+ASSETS/, 'this.ASSETS') : '',
  eraBlockMatch ? eraBlockMatch[0].replace(/^const\s+ERA_IMGS/, 'this.ERA_IMGS') : ''
].join('\n');

vm.runInContext(codeToEval, sandbox);

const outDir = path.resolve(process.cwd(), 'public/images');
const eraDir = path.join(outDir, 'era');
fs.mkdirSync(eraDir, { recursive: true });

function writeDataUri(dataUri, destPath) {
  const match = String(dataUri).match(/^data:image\/([a-zA-Z0-9+.-]+);base64,([\s\S]+)$/);
  if (!match) {
    throw new Error(`Invalid data URI for ${destPath}`);
  }
  const base64Clean = match[2].replace(/\s+/g, '');
  const buf = Buffer.from(base64Clean, 'base64');
  fs.writeFileSync(destPath, buf);
  const kb = (buf.length / 1024).toFixed(1);
  console.log(`  ✓ Saved ${path.relative(process.cwd(), destPath)} (${kb} KB)`);
}

console.log('[extract-assets] Extracting main brand & hero assets...');
if (sandbox.ASSETS) {
  if (sandbox.ASSETS.hero) writeDataUri(sandbox.ASSETS.hero, path.join(outDir, 'hero.jpg'));
  if (sandbox.ASSETS.crest) writeDataUri(sandbox.ASSETS.crest, path.join(outDir, 'crest.png'));
  if (sandbox.ASSETS.emblem) writeDataUri(sandbox.ASSETS.emblem, path.join(outDir, 'emblem.png'));
}

const ERA_KEY_MAP = [
  { test: /hac|rua/i, file: 'hac_rua.jpg' },
  { test: /ishin/i, file: 'ishin.jpg' },
  { test: /yamato/i, file: 'yamatodamashii.jpg' },
  { test: /hitotsu/i, file: 'hitotsu.jpg' },
  { test: /dream/i, file: 'the_dream.jpg' },
  { test: /genpei/i, file: 'genpei.jpg' },
  { test: /neverland/i, file: 'neverland.jpg' },
  { test: /shunpuu/i, file: 'shunpuu.jpg' },
  { test: /bakan|kodou/i, file: 'bakan_no_kodou.jpg' }
];

console.log('[extract-assets] Extracting Nishi era 2026 dance images...');
if (sandbox.ERA_IMGS) {
  for (const [key, uri] of Object.entries(sandbox.ERA_IMGS)) {
    const mapped = ERA_KEY_MAP.find((entry) => entry.test.test(key));
    const filename = mapped ? mapped.file : `${key}.jpg`;
    writeDataUri(uri, path.join(eraDir, filename));
  }
}

console.log('\n[extract-assets] Done! All full-resolution images are ready in public/images/.');
