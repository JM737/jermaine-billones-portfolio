const escapeHtml = (value = '') => String(value).replace(/[&<>'"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[char]);
const chips = (items) => items.map((item) => `<span class="chip">${escapeHtml(item)}</span>`).join('');

export function renderProjectCard(project) {
  const resultList = project.results.map((result) => `<li>${escapeHtml(result)}</li>`).join('');
  const resultHeading = project.resultsLabel ? `<h4 class="project-detail-label">${escapeHtml(project.resultsLabel)}</h4>` : '';
  const paper = project.paper
    ? `<a class="paper-preview" href="${escapeHtml(project.paper.pdf)}" target="_blank" rel="noreferrer" aria-label="Open ${escapeHtml(project.paper.label)} full paper PDF">
      <img src="${escapeHtml(project.paper.preview)}" alt="${escapeHtml(project.paper.label)} first page preview" loading="lazy">
    </a>`
    : '';
  const paperLink = project.paper
    ? `<a class="text-button paper-link" href="${escapeHtml(project.paper.pdf)}" target="_blank" rel="noopener noreferrer">Read project paper</a>`
    : '';
  const repositoryLink = project.repository
    ? `<a class="button project-source-link" href="${escapeHtml(project.repository)}" target="_blank" rel="noopener noreferrer">Source code</a>`
    : '';
  const demoLink = project.demo
    ? `<a class="button primary project-demo-link" href="${escapeHtml(project.demo)}" target="_blank" rel="noopener noreferrer">Live chatbot demo</a>`
    : '';
  const projectNote = project.note ? `<p class="project-note">${escapeHtml(project.note)}</p>` : '';
  return `<article class="project-card" data-category="${escapeHtml(project.category)}">
    ${paper}
    <div class="card-topline"><span>${escapeHtml(project.category)}</span>${project.teamProject ? `<span class="team-label">${escapeHtml(project.status || 'Team Project')}</span>` : ''}</div>
    <h3>${escapeHtml(project.title)}</h3><p>${escapeHtml(project.summary)}</p>
    ${projectNote}${resultHeading}<ul class="results">${resultList}</ul><div class="chips">${chips(project.skills)}</div>
    <div class="project-actions">${demoLink}${repositoryLink}${paperLink}</div>
  </article>`;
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

