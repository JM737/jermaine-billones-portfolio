import test from 'node:test';
import assert from 'node:assert/strict';
import { filterItems, emptyStateMarkup } from '../dist/assets/js/filters.js';
import { shouldCloseDialog } from '../dist/assets/js/dialog.js';
import { renderProjectCard } from '../dist/assets/js/render.js';

const sample = [{ category: 'A' }, { category: 'B' }, { category: 'A' }];

test('all filter returns every item', () => assert.equal(filterItems(sample, 'All').length, 3));
test('category filter returns only matching items', () => assert.deepEqual(filterItems(sample, 'B'), [{ category: 'B' }]));
test('empty state explains that no items match', () => assert.match(emptyStateMarkup('projects'), /No projects match/i));
test('Escape is the only key that closes the dialog', () => {
  assert.equal(shouldCloseDialog({ key: 'Escape' }), true);
  assert.equal(shouldCloseDialog({ key: 'Enter' }), false);
});
test('project without evidence does not render a broken evidence link', () => {
  const html = renderProjectCard({ id:'x', title:'X', category:'A', summary:'S', skills:['One'], results:[], evidence:[], teamProject:false });
  assert.doesNotMatch(html, /href=(?:"|')(?:undefined|null|)(?:"|')/);
  assert.doesNotMatch(html, /paper-preview|paper-link/);
});

test('project paper renders a linked accessible preview and full PDF action', () => {
  const html = renderProjectCard({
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
  });
  assert.match(html, /class="paper-preview"/);
  assert.match(html, /src="assets\/paper-preview\.png"/);
  assert.match(html, /href="assets\/paper\.pdf"/);
  assert.match(html, /target="_blank" rel="noreferrer"/);
  assert.match(html, /View Full Paper PDF/);
  assert.match(html, /Paper &amp; &lt;Evaluation&gt;/);
});
