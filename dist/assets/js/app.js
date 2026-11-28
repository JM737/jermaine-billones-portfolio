import { projects, credentials } from './content.js';
import { renderProjectCard, renderCredentialCard } from './render.js';
import { categoriesFor, filterItems, emptyStateMarkup } from './filters.js';
import { createNetworkBackground } from './network-background.js';

const projectGrid = document.querySelector('#project-grid');
const credentialGrid = document.querySelector('#credential-grid');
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
});

renderProjects(); renderCredentials();
renderFilters(document.querySelector('#project-filters'), projects, 'Project', renderProjects);
renderFilters(document.querySelector('#credential-filters'), credentials, 'Credential', renderCredentials);
