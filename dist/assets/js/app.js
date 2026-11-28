import { projects, credentials } from './content.js';
import { renderProjectCard, renderCredentialCard } from './render.js';
import { categoriesFor, filterItems, emptyStateMarkup } from './filters.js';
import { createDialogController } from './dialog.js';
import { createNetworkBackground } from './network-background.js';

const projectGrid = document.querySelector('#project-grid');
const credentialGrid = document.querySelector('#credential-grid');
const dialog = createDialogController(document.querySelector('#detail-dialog'));
const menuButton = document.querySelector('.menu-button');
const mobileMenu = document.querySelector('#mobile-menu');
const networkCanvas = document.querySelector('.network-background');
const networkBackground = networkCanvas ? createNetworkBackground(networkCanvas) : null;
networkBackground?.start();
window.addEventListener('pagehide', () => networkBackground?.destroy(), { once: true });
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!open));
  mobileMenu.classList.toggle('open', !open);
});
mobileMenu.addEventListener('click', (event) => {
  if (event.target.closest('a')) { menuButton.setAttribute('aria-expanded', 'false'); mobileMenu.classList.remove('open'); }
});

function renderFilters(container, items, label, render) {
  for (const [index, category] of categoriesFor(items).entries()) {
    const button = document.createElement('button');
    button.type = 'button'; button.className = 'filter-button'; button.textContent = category;
    button.setAttribute('aria-pressed', String(index === 0));
    button.addEventListener('click', () => {
      container.querySelectorAll('button').forEach((item) => item.setAttribute('aria-pressed', 'false'));
      button.setAttribute('aria-pressed', 'true'); render(category);
    });
    container.append(button);
  }
  container.setAttribute('aria-label', `${label} filters`);
}
function renderProjects(category = 'All') {
  const visible = filterItems(projects, category);
  projectGrid.innerHTML = visible.length ? visible.map(renderProjectCard).join('') : emptyStateMarkup('projects');
}
function renderCredentials(category = 'All') {
  const visible = filterItems(credentials, category);
  credentialGrid.innerHTML = visible.length ? visible.map(renderCredentialCard).join('') : emptyStateMarkup('credentials');
}

document.addEventListener('click', (event) => {
  const projectButton = event.target.closest('[data-project]');
  if (projectButton) {
    const project = projects.find(({ id }) => id === projectButton.dataset.project);
    const results = project.results.map((result) => `<li>${result}</li>`).join('');
    const evidence = project.evidence.length ? project.evidence.map(({ label, href }) => `<a class="button" href="${href}" target="_blank" rel="noreferrer">${label}</a>`).join('') : '<p class="muted">Reviewed public evidence will be added after the privacy pass.</p>';
    dialog.openDialog(projectButton, { title: project.title, kicker: project.teamProject ? 'Team Project' : project.category, html: `<p>${project.summary}</p><h3>Key results</h3><ul class="results">${results}</ul><h3>Technical skills</h3><p>${project.skills.join(' / ')}</p><div class="hero-actions">${evidence}</div>` });
  }
  const credentialButton = event.target.closest('[data-credential]');
  if (credentialButton) {
    const credential = credentials.find(({ id }) => id === credentialButton.dataset.credential);
    const visual = `<a href="${credential.asset}" target="_blank" rel="noreferrer" aria-label="Open ${credential.title} certificate image in a new tab"><img class="credential-image" src="${credential.asset}" alt="${credential.title} certificate awarded to Jermaine Billones"></a>`;
    dialog.openDialog(credentialButton, { title: credential.title, kicker: credential.type, html: `<p>${credential.issuer} / ${credential.date}</p>${visual}<p class="muted">Select the certificate to open the full-size public image.</p>` });
  }
});

renderProjects(); renderCredentials();
renderFilters(document.querySelector('#project-filters'), projects, 'Project', renderProjects);
renderFilters(document.querySelector('#credential-filters'), credentials, 'Credential', renderCredentials);
