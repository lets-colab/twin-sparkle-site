import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const html = readFileSync(join(root, 'index.html'), 'utf8');
const assets = {
  poster: join(root, 'assets', 'hero-poster.jpg'),
  film: join(root, 'assets', 'twin-sparkle-film.webm'),
  detail: join(root, 'assets', 'jewellery-detail.jpg'),
};

const expected = {
  poster: ['30e1f28e05a2097c', 68014],
  film: ['958c4f2298abffdc', 2362993],
  detail: ['4e6a4f0edfda2ec7', 44103],
};

test('externalized exact original media assets are present and unchanged', () => {
  for (const [key, file] of Object.entries(assets)) {
    const bytes = readFileSync(file);
    assert.equal(bytes.length, expected[key][1], `${key} byte count`);
    assert.ok(createHash('sha256').update(bytes).digest('hex').startsWith(expected[key][0]), `${key} sha256`);
  }
  assert.match(html, /src="assets\/hero-poster\.jpg"/);
  assert.match(html, /src="assets\/twin-sparkle-film\.webm"/);
  assert.equal((html.match(/src="assets\/jewellery-detail\.jpg"/g) ?? []).length, 2);
  assert.doesNotMatch(html, /data:(?:image|video)\//);
});

test('fast initial HTML and reusable independent media cache', () => {
  assert.ok(statSync(join(root, 'index.html')).size < 150_000, 'initial HTML must remain below 150kB');
  assert.match(html, /rel="preload" as="image" href="assets\/hero-poster\.jpg"/);
  assert.match(html, /<video[^>]+preload="none"/);
  assert.match(html, /<img class="poster"[^>]*fetchpriority="high"/);
});

test('readable chapter labels preserve brand and existing enquiries', () => {
  assert.match(html, /The reveal/);
  assert.match(html, /Explore the edit/);
  assert.match(html, /Get in touch/);
  assert.doesNotMatch(html, /(?:02 \/ The Reveal|03 \/ The Boutique|04 \/ Connect)/);
  assert.match(html, /The Twin Sparkle/);
  assert.match(html, /Jewellery/);
  assert.match(html, /Bags/);
  assert.match(html, /Footwear/);
  assert.match(html, /3D concept · not an actual product/);
  assert.match(html, /<meta name="robots" content="noindex,nofollow">/);
  assert.equal((html.match(/https:\/\/www.facebook.com\/share\/1FXbLFQ2mB\//g) ?? []).length, 5);
});

test('controls, fallback, 3D geometry, and reduced motion stay intact', () => {
  for (const element of ['motion','mode','left','right','hero-canvas','concept-glb','scene-status','collection-detail']) {
    assert.match(html, new RegExp(`id="${element}"`));
  }
  assert.match(html, /@media\(prefers-reduced-motion:reduce\)/);
  assert.match(html, /mq\.addEventListener\?\.\('change'/);
  assert.match(html, /function readModel\(\)/);
  assert.match(html, /data-mode="film"/);
  assert.match(html, /aria-live="polite"/);
  assert.match(html, /class="nojs-enquiries"/);
});

test('browser favicon resolves to a known original preview image', () => {
  assert.match(html, /<link rel="icon" type="image\/jpeg" href="assets\/hero-poster\.jpg">/);
});
