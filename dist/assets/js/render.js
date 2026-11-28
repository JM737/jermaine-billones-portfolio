const escapeHtml = (value = '') => String(value).replace(/[&<>'"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[char]);
const chips = (items) => items.map((item) => `<span class="chip">${escapeHtml(item)}</span>`).join('');

export function renderProjectCard(project) {
  const resultList = project.results.map((result) => `<li>${escapeHtml(result)}</li>`).join('');
  const paper = project.paper
    ? `<a class="paper-preview" href="${escapeHtml(project.paper.pdf)}" target="_blank" rel="noreferrer" aria-label="Open ${escapeHtml(project.paper.label)} full paper PDF">
      <img src="${escapeHtml(project.paper.preview)}" alt="${escapeHtml(project.paper.label)} first page preview" loading="lazy">
    </a>`
    : '';
  const paperLink = project.paper
    ? `<a class="text-button paper-link" href="${escapeHtml(project.paper.pdf)}" target="_blank" rel="noreferrer">View Full Paper PDF</a>`
    : '';
  return `<article class="project-card" data-category="${escapeHtml(project.category)}">
    ${paper}
    <div class="card-topline"><span>${escapeHtml(project.category)}</span>${project.teamProject ? '<span class="team-label">Team Project</span>' : ''}</div>
    <h3>${escapeHtml(project.title)}</h3><p>${escapeHtml(project.summary)}</p>
    <ul class="results">${resultList}</ul><div class="chips">${chips(project.skills)}</div>
    <div class="project-actions">${paperLink}<button class="text-button" type="button" data-project="${escapeHtml(project.id)}">View case study</button></div>
  </article>`;
}

export function renderCredentialCard(credential) {
  const view = `<button class="text-button" type="button" data-credential="${escapeHtml(credential.id)}">View full certificate</button>`;
  return `<article class="credential-card" data-category="${escapeHtml(credential.category)}">
    <button class="credential-preview" type="button" data-credential="${escapeHtml(credential.id)}" aria-label="View ${escapeHtml(credential.title)} certificate at full size">
      <img src="${escapeHtml(credential.asset)}" alt="${escapeHtml(credential.title)} certificate awarded to Jermaine Billones" loading="lazy">
    </button>
    <div class="credential-type">${escapeHtml(credential.type)}</div><h3>${escapeHtml(credential.title)}</h3>
    <p>${escapeHtml(credential.issuer)}</p><time>${escapeHtml(credential.date)}</time><div class="chips">${chips(credential.skills)}</div>${view}
  </article>`;
}

