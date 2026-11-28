import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join } from 'node:path';

const html = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8');
const resume = await readFile(new URL('../dist/resume.html', import.meta.url), 'utf8');
const base = await readFile(new URL('../dist/assets/css/base.css', import.meta.url), 'utf8');
const layout = await readFile(new URL('../dist/assets/css/layout.css', import.meta.url), 'utf8');
const resumeSkills = await readFile(new URL('../dist/assets/css/resume-skills.css', import.meta.url), 'utf8').catch(() => '');

test('document has one primary heading and semantic landmarks', () => {
  assert.equal((html.match(/<h1\b/g) || []).length, 1);
  for (const tag of ['<header', '<nav', '<main', '<footer']) assert.match(html, new RegExp(tag));
  assert.match(html, /class="skip-link"/);
});

test('professional destinations include resume, GitHub, and LinkedIn', () => {
  assert.match(html, /resume\.html/);
  assert.equal((html.match(/github\.com\/JM737/g) || []).length, 1);
  assert.equal((html.match(/linkedin\.com\/in\/jermaine-billones/g) || []).length, 1);
  assert.match(html, /class="profile-links"/);
  assert.doesNotMatch(html, /class="button[^"]*"[^>]+(?:github\.com|linkedin\.com)/i);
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

test('portfolio exposes a decorative neural-network canvas', () => {
  assert.match(html, /<canvas[^>]+class="network-background"[^>]+aria-hidden="true"/);
  assert.match(html, /class="hero-visual"/);
});

test('resume separates icon skills from text-only skills', () => {
  assert.equal((resume.match(/<h1\b/g) || []).length, 1);
  assert.match(resume, /data-skill-group="languages-frameworks"[^>]*class="skill-icon-list"/);
  assert.match(resume, /data-skill-group="tools"[^>]*class="skill-icon-list"/);
  assert.match(resume, /data-skill-group="data-ai"[^>]*class="skill-text-list"/);
  assert.match(resume, /id="view-pdf-resume"/);
});

test('data and AI resume skill group remains text-only', () => {
  const dataAi = resume.match(/<[^>]+data-skill-group="data-ai"[\s\S]*?<\/[^>]+>/)?.[0] || '';
  assert.doesNotMatch(dataAi, /<img|<svg/);
});

test('professional AI design tokens and background layering are defined', () => {
  assert.match(base, /--bg:#05080d/);
  assert.match(base, /--accent:#1688ff/);
  assert.match(layout, /\.network-background\{[^}]*position:fixed[^}]*pointer-events:none/);
});

test('resume layout, icons, and print treatment are explicit', () => {
  assert.match(resume, /class="resume-sections"/);
  assert.doesNotMatch(resume, /class="resume-sidebar"/);
  assert.match(layout, /\.skill-icon-list img\{[^}]*width:/);
  assert.match(layout, /@media print\{[\s\S]*background:#fff[\s\S]*color:#111/);
  assert.match(layout, /@media print\{[\s\S]*\.resume-toolbar[\s\S]*display:none/);
});

test('uploaded PDF resume opens from the web resume in a new tab', () => {
  const pdfPath = 'assets/resume/BILLONES_JERMAINE_RESUME.pdf';
  assert.ok(existsSync(join('dist', pdfPath)), 'PDF resume is missing');
  assert.match(resume, /href="assets\/resume\/BILLONES_JERMAINE_RESUME\.pdf"[^>]+target="_blank"[^>]+rel="noreferrer"/);
  assert.match(resume, />View PDF Resume<\/a>/);
});

test('resume uses local icons for the confirmed stack', () => {
  const names = ['java','python','php','javascript','dart','kotlin','laravel','flutter','git','github','colab','vscode','kaggle'];
  for (const name of names) {
    const path = `assets/icons/skills/${name}.svg`;
    assert.ok(existsSync(join('dist', path)), `${name} icon is missing`);
    assert.match(resume, new RegExp(`src="${path}"`));
  }
  assert.doesNotMatch(resume, /icons\/skills\/(?:rag|nlp|sql|flask|docker|mysql|aws)\.svg/);
  assert.doesNotMatch(resume, />SQL<|>Flask</);
  assert.match(resume, /data-skill-group="tools"[^>]*class="skill-icon-list"/);
});

test('resume skill logos use a normalized responsive presentation', () => {
  assert.match(resume, /href="assets\/css\/resume-skills\.css"/);
  assert.match(resume, /class="skill-logo skill-logo--java"/);
  assert.match(resume, /class="skill-logo skill-logo--php"/);
  assert.match(resumeSkills, /grid-template-columns:\s*repeat\(auto-fit,\s*minmax\(200px,\s*1fr\)\)/);
  assert.match(resumeSkills, /\.skill-logo\s*\{[^}]*width:\s*64px[^}]*height:\s*64px/);
  assert.doesNotMatch(resumeSkills, /\.skill-logo--(?:java|php|colab)\s*\{[^}]*transform:/);
});

test('resume uses the provided original SVG artwork instead of recreated 48px icons', async () => {
  const providedIcons = ['java','python','php','javascript','dart','kotlin','laravel','flutter','git','github','colab','vscode'];
  for (const name of providedIcons) {
    const svg = await readFile(new URL(`../dist/assets/icons/skills/${name}.svg`, import.meta.url), 'utf8');
    assert.match(svg, /viewBox="0 0 600 600"/, `${name} is not the provided SVG`);
  }

  const kaggle = await readFile(new URL('../dist/assets/icons/skills/kaggle.svg', import.meta.url), 'utf8');
  assert.match(kaggle, /viewBox="0 0 24 24"/);
  assert.match(kaggle, /<title>Kaggle<\/title>/);
});

test('resume keeps the same complete responsive navigation as the portfolio', () => {
  assert.match(resume, /class="menu-button"[^>]+aria-controls="mobile-menu"[^>]+aria-expanded="false"/);
  assert.match(resume, /id="mobile-menu"[\s\S]*?>Projects<[\s\S]*?>Credentials<[\s\S]*?>About<[\s\S]*?>Resume<[\s\S]*?>Contact</);
  assert.doesNotMatch(resume, /class="site-header resume-nav"/);
  assert.match(resume, /mobileMenu\.classList\.toggle\('open', !open\)/);
});
