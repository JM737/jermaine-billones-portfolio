const escapeHtml = (value = '') => String(value).replace(/[&<>'"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[char]);
const chips = (items) => items.map((item) => `<span class="chip">${escapeHtml(item)}</span>`).join('');

const arrow = '<span aria-hidden="true">&rarr;</span>';
const externalArrow = '<span aria-hidden="true">&#8599;</span>';

function renderProjectAction(project) {
  const label = project.paper ? 'Read paper' : 'View scope';
  const attributes = `class="project-link" data-project-details="${escapeHtml(project.id)}" aria-haspopup="dialog" aria-label="${label} for ${escapeHtml(project.title)}"`;
  const content = `<span class="project-link-label">${label}</span>${arrow}`;
  if (project.paper) {
    return `<a ${attributes} href="${escapeHtml(project.paper.pdf)}" target="_blank" rel="noopener noreferrer">${content}</a>`;
  }
  return `<button ${attributes} type="button">${content}</button>`;
}

export function renderFeaturedProject(project) {
  const demo = project.demo
    ? `<a class="button primary" href="${escapeHtml(project.demo)}" target="_blank" rel="noopener noreferrer">Try live chatbot ${externalArrow}</a>`
    : '';
  const repository = project.repository
    ? `<a class="button" href="${escapeHtml(project.repository)}" target="_blank" rel="noopener noreferrer">View GitHub ${externalArrow}</a>`
    : '';
  const workflow = project.workflow?.length
    ? `<div class="project-workflow">
        <h4 class="project-eyebrow">RAG workflow</h4>
        <ol role="list">${project.workflow.map((step) => `<li>${escapeHtml(step)}</li>`).join('')}</ol>
      </div>`
    : '';
  return `<article class="project-feature" id="${escapeHtml(project.id)}">
    <div>
      <p class="project-eyebrow">${escapeHtml(project.category)}</p>
      <h3>${escapeHtml(project.title)}</h3>
      <p class="project-overview">${escapeHtml(project.overview || project.summary)}</p>
      <div class="project-actions">${demo}${repository}${renderProjectAction(project)}</div>
    </div>
    ${workflow}
  </article>`;
}

export function renderProjectRow(project) {
  const status = project.status ? `<p class="project-eyebrow">${escapeHtml(project.status)}</p>` : '';
  return `<article class="project-row" id="${escapeHtml(project.id)}">
    <div>
      ${status}
      <h4>${escapeHtml(project.title)}</h4>
      <p class="project-overview">${escapeHtml(project.overview || project.summary)}</p>
    </div>
    ${renderProjectAction(project)}
  </article>`;
}

export function renderProjectDetails(project) {
  const note = project.note ? `<p class="project-note">${escapeHtml(project.note)}</p>` : '';
  const results = project.results.length
    ? `<h3>${escapeHtml(project.resultsLabel || 'Project highlights')}</h3>
      <ul>${project.results.map((result) => `<li>${escapeHtml(result)}</li>`).join('')}</ul>`
    : '';
  const evidence = (project.evidence || []).map(({ label, href }) =>
    `<a class="project-link" href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)} ${externalArrow}</a>`,
  ).join('');
  const paper = project.paper
    ? `<a class="paper-preview" href="${escapeHtml(project.paper.pdf)}" target="_blank" rel="noopener noreferrer" aria-label="Open full paper PDF for ${escapeHtml(project.title)}">
        <span>Open full paper PDF ${externalArrow}</span>
        <img src="${escapeHtml(project.paper.preview)}" alt="First page of ${escapeHtml(project.paper.label)}">
      </a>`
    : '';
  return `<div class="project-details${paper ? ' project-details--paper' : ''}">
    ${paper}
    <div>
      <p>${escapeHtml(project.summary)}</p>
      ${note}
      ${results}
      <div class="chips">${chips(project.skills)}</div>
      ${evidence}
    </div>
  </div>`;
}

export function renderCredentialCard(credential) {
  const view = `<a class="text-button credential-full-link" href="${escapeHtml(credential.asset)}" target="_blank" rel="noreferrer">Open full certificate</a>`;
  return `<article class="credential-card" data-category="${escapeHtml(credential.category)}">
    <a class="credential-preview" href="${escapeHtml(credential.asset)}" target="_blank" rel="noreferrer" aria-label="Open ${escapeHtml(credential.title)} certificate at full size">
      <img src="${escapeHtml(credential.asset)}" alt="${escapeHtml(credential.title)} certificate awarded to Jermaine Billones" loading="lazy">
    </a>
    <div class="credential-type">${escapeHtml(credential.type)}</div><h3>${escapeHtml(credential.title)}</h3>
    <p>${escapeHtml(credential.issuer)}</p><time>${escapeHtml(credential.date)}</time><div class="chips">${chips(credential.skills)}</div>${view}
  </article>`;
}

