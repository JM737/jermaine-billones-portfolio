import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { projects, credentials, profile } from '../dist/assets/js/content.js';

test('profile exposes professional destinations', () => {
  assert.equal(profile.github, 'https://github.com/JM737');
  assert.match(profile.linkedin, /linkedin\.com\/in\/jermaine-billones/);
});

test('selected projects lead with the chatbot and show the capstone second', () => {
  const required = ['id', 'title', 'category', 'overview', 'summary', 'skills', 'results', 'evidence', 'teamProject'];
  assert.deepEqual(projects.map(({ id }) => id), [
    'jru-policy-rag',
    'egg-stakeholder-dss',
    'retail-satisfaction-risk',
    'lifeline-app',
  ]);
  for (const project of projects) {
    for (const key of required) assert.ok(key in project, `${project.id} missing ${key}`);
    assert.ok(Array.isArray(project.skills) && project.skills.length > 0);
    assert.ok(Array.isArray(project.results));
    assert.ok(Array.isArray(project.evidence));
  }

  const [chatbot, capstone] = projects;
  assert.equal(chatbot.demo, 'https://undev-jru-rag-chatbot.streamlit.app/');
  assert.equal(chatbot.repository, 'https://github.com/JM737/JRU-Student-Handbook-RAG');
  assert.equal(capstone.status, 'Capstone in progress');
  assert.equal(capstone.resultsLabel, 'Current scope');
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

test('the chatbot, analytics project, and LifeLine expose their local reports and previews', () => {
  const expected = {
    'jru-policy-rag': 'UnDev_Final_IEEE_Report.pdf',
    'retail-satisfaction-risk': 'Group 7.1_IEEE_Billones_Cordova.pdf',
    'lifeline-app': 'Lifeline Research.pdf',
  };
  const projectsWithReports = projects.filter(({ paper }) => paper);
  assert.deepEqual(projectsWithReports.map(({ id }) => id), Object.keys(expected));
  for (const { id, paper } of projectsWithReports) {
    const directory = `assets/projects/${id}`;
    assert.equal(paper.pdf, `${directory}/${expected[id]}`);
    assert.equal(paper.preview, `${directory}/paper-preview.png`);
    assert.ok(existsSync(join('dist', paper.preview)), `${id} preview is missing`);
    assert.ok(existsSync(join('dist', paper.pdf)), `${id} PDF is missing`);
  }
});
