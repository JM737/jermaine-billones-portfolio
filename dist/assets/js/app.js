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

// Reveal content as it enters the viewport. The CSS keeps everything visible
// when motion is reduced or IntersectionObserver is unavailable.
const revealTargets = document.querySelectorAll(
  '.section-head, .focus-card, .skills-strip, .project-card, .credential-card, .contact-panel'
);
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  revealTargets.forEach((element, index) => {
    element.classList.add('reveal-on-scroll');
    element.style.setProperty('--reveal-delay', `${Math.min(index % 4, 3) * 75}ms`);
  });

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -32px 0px' });

  revealTargets.forEach((element) => revealObserver.observe(element));
}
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
  observeRenderedCards(projectGrid);
}
function renderCredentials(category = 'All') {
  const visible = filterItems(credentials, category);
  credentialGrid.innerHTML = visible.length ? visible.map(renderCredentialCard).join('') : emptyStateMarkup('credentials');
  observeRenderedCards(credentialGrid);
}

function observeRenderedCards(grid) {
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  grid.querySelectorAll('.project-card, .credential-card').forEach((element, index) => {
    element.classList.add('reveal-on-scroll');
    element.style.setProperty('--reveal-delay', `${Math.min(index % 3, 2) * 70}ms`);
    cardRevealObserver.observe(element);
  });
}

const cardRevealObserver = 'IntersectionObserver' in window
  ? new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' })
  : null;

document.addEventListener('click', (event) => {
});

renderProjects(); renderCredentials();
renderFilters(document.querySelector('#project-filters'), projects, 'Project', renderProjects);
renderFilters(document.querySelector('#credential-filters'), credentials, 'Credential', renderCredentials);
