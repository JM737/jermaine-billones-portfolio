# Professional AI Portfolio Redesign

## Intent

Redesign Jermaine D. Billones' e-portfolio for internship recruiters so it feels clean, credible, and technically current. The portfolio should communicate software engineering, data, and AI capability without resembling a gaming, cyberpunk, or hacker website.

## Goals

- Establish a coherent true-black visual system across the portfolio and web résumé.
- Use electric blue as the primary accent, with restrained cyan and violet highlights.
- Improve typography, spacing, hierarchy, interaction states, and responsive behavior.
- Preserve the existing projects, IEEE paper previews, credentials, filters, modal details, links, and contact content.
- Add a recognizable colored icon for every listed programming language and software framework while keeping the résumé readable and printable.
- Introduce a subtle continuously moving neural-network background across the portfolio.
- Retain accessible contrast, keyboard focus states, reduced-motion support, and a useful print stylesheet.

## Non-goals and anti-goals

- Do not add invented projects, metrics, experience, education, or credentials.
- Do not replace the current static HTML/CSS/JavaScript architecture with a new framework.
- Do not use humanoid robots, generic AI brains, terminal styling, neon grids, excessive glow, skill bars, proficiency percentages, or colorful skill pills.
- Do not remove or weaken the existing academic-paper and credential preview functionality.

## Selected direction

The selected direction is an editorial black-and-electric-blue portfolio with a subtle code-native neural/data-flow motif. It combines the professionalism of a restrained recruiter portfolio with enough AI character to distinguish Jermaine's specialization.

### Portfolio page

- Quiet sticky header with the existing `JB.` mark and essential navigation.
- Strong left-aligned hero using the existing headline and introduction.
- A subtle CSS/SVG neural-network line composition occupies the hero's right side and remains decorative and accessible.
- Electric blue highlights a small part of the hero headline and the primary action.
- Technical-focus items use an open horizontal rail rather than four bulky cards.
- Project and credential sections use clearer hierarchy, stronger preview framing, and consistent actions while preserving current filtering and dialogs.
- About and contact content use an asymmetrical editorial layout with a focused internship call to action.

### Résumé page

- A compact header contains the name, role, contact links, back navigation, and a print/save control.
- Desktop uses a two-column layout: profile, skills, and education in a narrow rail; projects and credentials in the wider column.
- Mobile collapses to a logical single-column reading order.
- Every programming language and software framework receives its own recognizable technology icon. Examples include the Java cup for Java, the Python mark for Python, and the Laravel, Flask, and Flutter marks for their respective frameworks.
- Languages and frameworks with established brand colors retain restrained versions of those colors.
- Development tools, databases, cloud platforms, libraries, and AI concepts—including Git, Docker, GitHub Actions, MySQL, MariaDB, AWS, scikit-learn, pandas, neural networks, NLP, RAG, FAISS, ChromaDB, and model evaluation—remain clean text without icons.
- Languages and frameworks are presented as compact icon-and-name items. The remaining skills use a clean text list. Neither treatment includes proficiency bars or claims skill levels.
- The icon system remains legible in print, where colors are reduced but not completely removed.
- Print mode switches to white paper, dark text, compact spacing, and subtle retained icon color.

## Design system

- Background: true near-black, approximately `#05080d`.
- Raised surface: cool black-blue, used sparingly.
- Primary text: cool white; secondary text: cool gray.
- Primary accent: electric blue; supporting accents: cyan and violet.
- Borders: thin cool-blue-gray rules with stronger blue focus states.
- Typography: modern system sans-serif stack with bold, tightly tracked display headings and comfortable body copy.
- Geometry: modest radii, open layouts, thin rules, and minimal shadow.
- Interface motion: short entrance and hover transitions; disabled under `prefers-reduced-motion`.
- Ambient background motion: a full-page code-native neural-network field rendered with Canvas or SVG. Nodes drift slowly, connections fade by distance, and occasional pulses travel through selected edges to suggest information flow and model inference.
- The network remains behind all content, uses low opacity, does not intercept pointer input, adapts its node count to the viewport, and pauses or becomes static under `prefers-reduced-motion`.

## Approaches considered

1. **Electric-blue editorial AI — selected.** Best balance of recruiter credibility, AI identity, accessibility, and straightforward implementation in the existing static site.
2. **Blue-violet futuristic glass.** More visibly futuristic, but glass panels and gradients would make the project-heavy site feel busier and less professional.
3. **Emerald data-lab minimalism.** Clean and distinctive, but it reads more like infrastructure or cybersecurity than Jermaine's broader software, machine-learning, and analytics focus.

## Constraints and implementation notes

- Work within `dist/index.html`, `dist/resume.html`, the existing CSS files, and current JavaScript/data modules.
- Use code-native HTML, CSS, and inline SVG icons; generated concepts are visual references, not production screenshots.
- Prefer locally stored SVG brand icons for the programming languages and frameworks so the résumé does not depend on third-party requests at runtime. Include accessible labels and text fallbacks for every icon.
- Keep the animated network computationally lightweight, cap its device-pixel ratio and node count, and pause rendering while the page is hidden.
- Preserve semantic markup and existing test expectations unless a test must be updated to represent an intentional structural improvement.
- Verify desktop and mobile rendering, keyboard interactions, project filters, dialogs, paper links, résumé printing, and automated tests before completion.
