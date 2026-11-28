import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { projects, credentials, profile } from '../dist/assets/js/content.js';

test('profile exposes professional destinations', () => {
  assert.equal(profile.github, 'https://github.com/JM737');
  assert.match(profile.linkedin, /linkedin\.com\/in\/jermaine-billones/);
});

test('projects follow the portfolio content contract', () => {
  const required = ['id', 'title', 'category', 'summary', 'skills', 'results', 'evidence', 'teamProject'];
  assert.ok(projects.length >= 11);
  for (const project of projects) {
    for (const key of required) assert.ok(key in project, `${project.id} missing ${key}`);
    assert.ok(Array.isArray(project.skills) && project.skills.length > 0);
    assert.ok(Array.isArray(project.results));
    assert.ok(Array.isArray(project.evidence));
  }
  assert.equal(new Set(projects.map(({ id }) => id)).size, projects.length);
  assert.equal(projects.some(({ id }) => id.includes('duplicate')), false);
});

test('credentials are categorized accurately', () => {
  const required = ['id', 'title', 'issuer', 'date', 'type', 'category', 'skills', 'asset'];
  assert.ok(credentials.length >= 11);
  for (const credential of credentials) {
    for (const key of required) assert.ok(key in credential, `${credential.id} missing ${key}`);
  }
  const awsCourses = credentials.filter(({ issuer }) => issuer.includes('AWS'));
  assert.ok(awsCourses.every(({ type }) => type === 'Training'));
  assert.equal(new Set(credentials.map(({ id }) => id)).size, credentials.length);
});

test('AppCon certificate is public and connected to LifeLine', () => {
  const credential = credentials.find(({ id }) => id === 'appcon-code-brew');
  const project = projects.find(({ id }) => id === 'lifeline-app');
  assert.ok(credential?.asset);
  assert.ok(existsSync(join('dist', credential.asset)));
  assert.ok(project.evidence.some(({ href }) => href === credential.asset));
  assert.equal(project.teamProject, true);
});

test('thirteen academic projects expose local paper previews and PDFs', () => {
  const papers = projects.filter(({ paper }) => paper);
  assert.equal(papers.length, 13);
  for (const project of papers) {
    assert.deepEqual(Object.keys(project.paper).sort(), ['label', 'pdf', 'preview']);
    assert.match(project.paper.preview, /\.png$/);
    assert.match(project.paper.pdf, /\.pdf$/);
    assert.ok(existsSync(join('dist', project.paper.preview)), `${project.id} preview is missing`);
    assert.ok(existsSync(join('dist', project.paper.pdf)), `${project.id} PDF is missing`);
  }
});

test('remaining ML and deep-learning cards expose their local reports', () => {
  const expected = {
    'mental-health-risk': 'assets/projects/mental-health-risk/BILLONES_Exercise_PTM1_report.pdf',
    'nlp-concepts': 'assets/projects/nlp-concepts/ExerciseWWP2_IntroductiontoNLP_BILLONES.pdf',
    'customer-support-ocr': 'assets/projects/customer-support-ocr/Exercise PT-P1_Deep Learning (Neural Networks)_BILLONES.pdf',
  };

  for (const [id, pdf] of Object.entries(expected)) {
    const project = projects.find((item) => item.id === id);
    assert.equal(project.paper.pdf, pdf);
    assert.ok(existsSync(join('dist', project.paper.preview)), `${id} preview is missing`);
    assert.ok(existsSync(join('dist', project.paper.pdf)), `${id} PDF is missing`);
  }
});

test('newly documented machine-learning and JRU RAG projects expose their reports', () => {
  const expected = {
    'knn-iris': 'assets/projects/knn-iris/PT-P2-BILLONES_JERMAINE.pdf',
    'fitness-regression': 'assets/projects/fitness-regression/Report.pdf',
    'jru-policy-rag': 'assets/projects/jru-policy-rag/UnDev_Final_IEEE_Report.pdf',
  };

  for (const [id, pdf] of Object.entries(expected)) {
    const project = projects.find((item) => item.id === id);
    assert.equal(project.paper.pdf, pdf);
    assert.ok(existsSync(join('dist', project.paper.preview)), `${id} preview is missing`);
    assert.ok(existsSync(join('dist', project.paper.pdf)), `${id} PDF is missing`);
  }

  const jruRag = projects.find(({ id }) => id === 'jru-policy-rag');
  const proposal = jruRag.evidence.find(({ label }) => label === 'Research proposal PDF');
  assert.equal(proposal.href, 'assets/projects/jru-policy-rag/WW-M2-Proposal_UnDev.pdf');
  assert.ok(existsSync(join('dist', proposal.href)));
});

test('LifeLine exposes its research paper and first-page preview', () => {
  const project = projects.find(({ id }) => id === 'lifeline-app');
  assert.equal(project.paper.label, 'LifeLine Research');
  assert.equal(project.paper.preview, 'assets/projects/lifeline-app/paper-preview.png');
  assert.equal(project.paper.pdf, 'assets/projects/lifeline-app/Lifeline Research.pdf');
});

test('paper metadata does not alter established project results', () => {
  const literacy = projects.find(({ id }) => id === 'literacy-rag');
  assert.ok(literacy.results.includes('Top-k retrieval of 3–5'));
});
