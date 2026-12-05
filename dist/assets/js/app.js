import { projects, credentials } from './content.js';
import { renderFeaturedProject, renderProjectRow, renderProjectDetails, renderCredentialCard } from './render.js';
import { categoriesFor, filterItems, emptyStateMarkup } from './filters.js';
import { createDialogController } from './dialog.js';
import { createNetworkBackground } from './network-background.js';

const projectGrid = document.querySelector('#project-grid');
const credentialGrid = document.querySelector('#credential-grid');
const credentialCarousel = document.querySelector('.credential-carousel');
let credentialLoopSpan = 0;
const menuButton = document.querySelector('.menu-button');
const mobileMenu = document.querySelector('#mobile-menu');
const networkCanvas = document.querySelector('.network-background');
const networkBackground = networkCanvas ? createNetworkBackground(networkCanvas) : null;
networkBackground?.start();
window.addEventListener('pagehide', () => networkBackground?.destroy(), { once: true });

// Reveal content as it enters the viewport. The CSS keeps everything visible
// when motion is reduced or IntersectionObserver is unavailable.
const revealTargets = document.querySelectorAll(
  '.section-head, .focus-card, .skills-strip, .credential-card, .contact-panel'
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
function renderProjects() {
  const [featuredProject, ...moreProjects] = projects;
  projectGrid.innerHTML = `
    ${renderFeaturedProject(featuredProject)}
    <div class="more-projects">
      <h3>More projects</h3>
      ${moreProjects.map(renderProjectRow).join('')}
    </div>`;
}

const { openDialog } = createDialogController(document.querySelector('#project-dialog'));
projectGrid.addEventListener('click', (event) => {
  const trigger = event.target.closest('[data-project-details]');
  if (!trigger) return;
  if (trigger.matches('a') && (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)) return;
  const project = projects.find(({ id }) => id === trigger.dataset.projectDetails);
  if (!project) return;

  event.preventDefault();
  const category = project.status || project.category;
  openDialog(trigger, {
    title: project.title,
    kicker: project.teamProject ? `${category} · Team project` : category,
    html: renderProjectDetails(project),
  });
});
function renderCredentials(category = 'All') {
  const visible = filterItems(credentials, category);
  credentialGrid.innerHTML = visible.length ? visible.map(renderCredentialCard).join('') : emptyStateMarkup('credentials');
  const originalCards = [...credentialGrid.querySelectorAll(':scope > .credential-card')];
  const appendCredentialCopy = () => originalCards.forEach((card) => {
    const copy = card.cloneNode(true);
    copy.dataset.loopCopy = 'true';
    copy.setAttribute('aria-hidden', 'true');
    copy.inert = true;
    credentialGrid.append(copy);
  });
  if (originalCards.length) appendCredentialCopy();
  credentialGrid.scrollLeft = 0;
  const firstCard = credentialGrid.querySelector(':scope > .credential-card');
  const firstCopy = credentialGrid.querySelector(':scope > .credential-card[data-loop-copy="true"]');
  credentialLoopSpan = firstCard && firstCopy ? firstCopy.offsetLeft - firstCard.offsetLeft : 0;
  while (credentialLoopSpan > 1 && credentialGrid.scrollWidth < credentialGrid.clientWidth + credentialLoopSpan + 2) {
    appendCredentialCopy();
  }
  updateCredentialControls();
  observeRenderedCards(credentialGrid);
}

function updateCredentialControls() {
  if (!credentialCarousel) return;
  const arrows = credentialCarousel.querySelectorAll('.credential-arrow');
  arrows.forEach((button) => {
    button.disabled = credentialLoopSpan <= 1;
  });
}

function normalizeCredentialLoop() {
  if (credentialLoopSpan <= 1) return;
  while (credentialGrid.scrollLeft >= credentialLoopSpan) credentialGrid.scrollLeft -= credentialLoopSpan;
}

const credentialMotionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
let credentialMotionPaused = false;
let credentialMotionFrame = null;
let credentialLastFrame = 0;
let credentialPauseTimer = null;
let credentialSpeed = 0;
let credentialTargetSpeed = 0.045;
let credentialEaseFrame = null;
const credentialBaseSpeed = 0.045;
function stopCredentialMotion() {
  credentialMotionPaused = true;
  credentialTargetSpeed = 0;
  if (credentialMotionFrame !== null) cancelAnimationFrame(credentialMotionFrame);
  credentialMotionFrame = null;
  if (credentialEaseFrame !== null) return;
  const easeToStop = (timestamp) => {
    const delta = credentialLastFrame ? Math.min(timestamp - credentialLastFrame, 40) : 16;
    credentialLastFrame = timestamp;
    credentialSpeed += (credentialTargetSpeed - credentialSpeed) * Math.min(1, delta / 180);
    if (credentialSpeed > 0.0005 && credentialLoopSpan > 1) {
      credentialGrid.scrollLeft += delta * credentialSpeed;
      normalizeCredentialLoop();
      credentialEaseFrame = requestAnimationFrame(easeToStop);
    } else {
      credentialSpeed = 0;
      credentialLastFrame = 0;
      credentialEaseFrame = null;
      credentialGrid.classList.remove('is-auto-moving');
    }
  };
  credentialEaseFrame = requestAnimationFrame(easeToStop);
}
function startCredentialMotion() {
  if (credentialMotionPreference.matches || credentialMotionPaused || credentialMotionFrame !== null) return;
  credentialTargetSpeed = credentialBaseSpeed;
  credentialGrid.classList.add('is-auto-moving');
  if (credentialEaseFrame !== null) {
    cancelAnimationFrame(credentialEaseFrame);
    credentialEaseFrame = null;
  }
  const step = (timestamp) => {
    credentialMotionFrame = null;
    if (credentialMotionPaused || credentialMotionPreference.matches) return;
    if (credentialLoopSpan <= 1) return;
    const delta = credentialLastFrame ? Math.min(timestamp - credentialLastFrame, 40) : 0;
    credentialLastFrame = timestamp;
    credentialSpeed += (credentialTargetSpeed - credentialSpeed) * Math.min(1, delta / 360);
    if (credentialLastFrame) {
      credentialGrid.scrollLeft += delta * credentialSpeed;
      normalizeCredentialLoop();
    }
    credentialMotionFrame = requestAnimationFrame(step);
  };
  credentialMotionFrame = requestAnimationFrame(step);
}
function pauseCredentialMotion() {
  stopCredentialMotion();
  clearTimeout(credentialPauseTimer);
  credentialPauseTimer = setTimeout(() => {
    if (credentialPointerInside || credentialHasFocus) return;
    credentialMotionPaused = false;
    credentialLastFrame = 0;
    startCredentialMotion();
  }, 1400);
}

let credentialPointerInside = false;
let credentialHasFocus = false;
credentialGrid.addEventListener('pointerover', (event) => {
  if (event.pointerType === 'touch') return;
  const card = event.target.closest('.credential-card');
  if (!card) return;
  credentialPointerInside = true;
  stopCredentialMotion();
});
credentialGrid.addEventListener('pointerout', (event) => {
  if (event.pointerType === 'touch') return;
  const card = event.target.closest('.credential-card');
  if (!card || card.contains(event.relatedTarget)) return;
  if (!credentialGrid.querySelector('.credential-card:hover')) {
    credentialPointerInside = false;
    if (!credentialHasFocus) {
      clearTimeout(credentialPauseTimer);
      credentialMotionPaused = false;
      startCredentialMotion();
    }
  }
});
credentialCarousel?.addEventListener('focusin', () => {
  credentialHasFocus = true;
  stopCredentialMotion();
});
credentialCarousel?.addEventListener('focusout', (event) => {
  if (!credentialCarousel.contains(event.relatedTarget)) {
    credentialHasFocus = false;
    clearTimeout(credentialPauseTimer);
    credentialMotionPaused = false;
    if (!credentialPointerInside) startCredentialMotion();
  }
});
credentialGrid.addEventListener('touchstart', stopCredentialMotion, { passive: true });
credentialGrid.addEventListener('touchend', pauseCredentialMotion, { passive: true });
credentialGrid.addEventListener('touchcancel', pauseCredentialMotion, { passive: true });
credentialMotionPreference.addEventListener?.('change', () => {
  if (credentialMotionPreference.matches) stopCredentialMotion();
  else { credentialMotionPaused = false; startCredentialMotion(); }
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden) stopCredentialMotion();
  else { credentialMotionPaused = false; startCredentialMotion(); }
});
window.addEventListener('pagehide', stopCredentialMotion, { once: true });

credentialCarousel?.querySelectorAll('.credential-arrow').forEach((button) => {
  button.addEventListener('click', () => {
    const card = credentialGrid.querySelector('.credential-card');
    if (!card) return;
    const gap = parseFloat(getComputedStyle(credentialGrid).columnGap) || 16;
    const distance = card.getBoundingClientRect().width + gap;
    if (button.dataset.direction === 'previous' && credentialGrid.scrollLeft <= 2 && credentialLoopSpan > 0) {
      credentialGrid.scrollLeft = credentialLoopSpan;
    }
    credentialGrid.scrollBy({ left: button.dataset.direction === 'next' ? distance : -distance, behavior: 'smooth' });
  });
});
credentialGrid.addEventListener('scroll', () => {
  normalizeCredentialLoop();
  updateCredentialControls();
}, { passive: true });
window.addEventListener('resize', updateCredentialControls);

// Allow mouse dragging on desktop while native touch scrolling handles mobile swipes.
let dragStart = null;
credentialGrid.addEventListener('pointerdown', (event) => {
  pauseCredentialMotion();
  if (event.pointerType !== 'mouse' || event.target.closest('a,button')) return;
  dragStart = { x: event.clientX, scrollLeft: credentialGrid.scrollLeft };
  credentialGrid.classList.add('is-dragging');
  credentialGrid.setPointerCapture(event.pointerId);
});
credentialGrid.addEventListener('pointermove', (event) => {
  if (dragStart) credentialGrid.scrollLeft = dragStart.scrollLeft - (event.clientX - dragStart.x);
});
const finishCredentialDrag = () => { dragStart = null; credentialGrid.classList.remove('is-dragging'); };
credentialGrid.addEventListener('pointerup', finishCredentialDrag);
credentialGrid.addEventListener('pointercancel', finishCredentialDrag);

function observeRenderedCards(grid) {
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  grid.querySelectorAll('.credential-card:not([data-loop-copy])').forEach((element, index) => {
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

renderProjects();
renderCredentials();
startCredentialMotion();
renderFilters(document.querySelector('#credential-filters'), credentials, 'Credential', renderCredentials);
