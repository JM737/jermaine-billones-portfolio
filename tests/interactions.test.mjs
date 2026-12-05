import test from 'node:test';
import assert from 'node:assert/strict';
import { filterItems, emptyStateMarkup } from '../dist/assets/js/filters.js';
import { shouldCloseDialog } from '../dist/assets/js/dialog.js';
import { projects } from '../dist/assets/js/content.js';
import { renderFeaturedProject, renderProjectDetails, renderProjectRow } from '../dist/assets/js/render.js';

const sample = [{ category: 'A' }, { category: 'B' }, { category: 'A' }];

test('all filter returns every item', () => assert.equal(filterItems(sample, 'All').length, 3));
test('category filter returns only matching items', () => assert.deepEqual(filterItems(sample, 'B'), [{ category: 'B' }]));
test('empty state explains that no items match', () => assert.match(emptyStateMarkup('projects'), /No projects match/i));
test('Escape is the only key that closes the dialog', () => {
  assert.equal(shouldCloseDialog({ key: 'Escape' }), true);
  assert.equal(shouldCloseDialog({ key: 'Enter' }), false);
});
test('the featured chatbot offers its demo and source without opening details', () => {
  const [chatbot] = projects;
  const html = renderFeaturedProject(chatbot);
  assert.match(html, /class="project-feature"/);
  assert.ok(html.includes(`href="${chatbot.demo}"`));
  assert.ok(html.includes(`href="${chatbot.repository}"`));
  assert.match(html, /<ol[^>]*><li>JRU handbooks and guides<\/li>/);
  assert.doesNotMatch(html, /<img/);
});

test('the compact capstone row opens scope and has no empty paper link', () => {
  const [, capstone] = projects;
  const row = renderProjectRow(capstone);
  const details = renderProjectDetails(capstone);
  assert.match(row, /<button[^>]*data-project-details="egg-stakeholder-dss"[^>]*aria-haspopup="dialog"/);
  assert.match(row, /View scope/);
  assert.match(details, /<h3>Current scope<\/h3>/);
  assert.match(details, /QR-enabled weekly farm production reporting/);
  assert.doesNotMatch(row + details, /href=|paper-preview/);
});

test('a paper stays available from its row and has an accessible on-demand preview', () => {
  const project = {
    id: 'paper',
    title: 'Paper Project',
    category: 'Research',
    summary: 'Summary',
    skills: ['Testing'],
    results: [],
    evidence: [],
    teamProject: false,
    paper: {
      label: 'Paper & <Evaluation>',
      preview: 'assets/paper-preview.png',
      pdf: 'assets/paper.pdf',
    },
  };
  const row = renderProjectRow(project);
  const details = renderProjectDetails(project);
  assert.match(row, /data-project-details="paper"[^>]*href="assets\/paper\.pdf"/);
  assert.doesNotMatch(row, /<img/);
  assert.match(details, /class="paper-preview" href="assets\/paper\.pdf" target="_blank" rel="noopener noreferrer"/);
  assert.match(details, /src="assets\/paper-preview\.png" alt="First page of Paper &amp; &lt;Evaluation&gt;"/);
  assert.match(details, /Open full paper PDF/);
});
