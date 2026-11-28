import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const html = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8');
const base = await readFile(new URL('../dist/assets/css/base.css', import.meta.url), 'utf8');
const layout = await readFile(new URL('../dist/assets/css/layout.css', import.meta.url), 'utf8');

test('document has one primary heading and semantic landmarks', () => {
  assert.equal((html.match(/<h1\b/g) || []).length, 1);
  for (const tag of ['<header', '<nav', '<main', '<footer']) assert.match(html, new RegExp(tag));
  assert.match(html, /class="skip-link"/);
});

test('professional destinations include resume, GitHub, and LinkedIn', () => {
  assert.match(html, /resume\.html/);
  assert.match(html, /github\.com\/JM737/);
  assert.match(html, /linkedin\.com\/in\/jermaine-billones/);
});

test('mobile navigation has an accessible control', () => {
  assert.match(html, /aria-controls="mobile-menu"/);
  assert.match(html, /aria-expanded="false"/);
});

test('dialog and motion preferences are accessible', () => {
  assert.match(html, /<dialog[^>]+aria-labelledby=/);
  assert.match(html, /aria-label="Close dialog"/);
  assert.match(base, /:focus-visible/);
  assert.match(base, /prefers-reduced-motion:reduce/);
});

test('minimum text sizes are explicit', () => {
  assert.match(base, /font-size:16px/);
  assert.doesNotMatch(layout, /font-size:(?:[0-9]|1[0-3])px/);
});

test('paper previews are contained and project actions remain responsive', () => {
  assert.match(layout, /\.paper-preview\{/);
  assert.match(layout, /\.paper-preview img\{[^}]*object-fit:contain/);
  assert.match(layout, /\.project-actions\{[^}]*flex-wrap:wrap/);
});
