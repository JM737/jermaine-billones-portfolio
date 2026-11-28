# IEEE Paper Previews Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Show first-page previews and full-PDF links on the six portfolio project cards with public academic papers.

**Architecture:** Generate one static preview image from each source PDF and store it beside that PDF. Extend the project data with an optional `paper` object, teach the existing renderer to conditionally output accessible preview/link markup, and style that markup using the certificate-card visual pattern.

**Tech Stack:** Static HTML, CSS, ES modules, Node.js test runner, Poppler/PDF rendering utilities.

**Spec:** `docs/superpowers/specs/2026-11-28-ieee-paper-previews-design.md`

## Global Constraints

- Keep the site dependency-free at runtime.
- Preserve existing PDFs and the existing project case-study dialog.
- Use relative asset paths compatible with GitHub Pages.
- Open PDFs in a new tab with `rel="noreferrer"`.
- Render preview markup only when a valid `paper` object exists.
- Git commits remain pending while `.git` is read-only in this session.

## Review Focus

- A project without `paper` must render no broken image or PDF link; covered by Task 2 interaction tests.
- Every declared preview and PDF path must exist; covered by Task 1 content tests.
- Titles and labels containing punctuation must be HTML-escaped; covered by Task 2 interaction tests.
- Preview links must expose descriptive accessible labels; covered by Task 2 interaction tests.
- Images must remain contained and cards usable at mobile width; covered by Task 3 stylesheet assertions and visual inspection.

---

### Task 1: Generate and Register Paper Assets

**Files:**
- Create: `dist/assets/projects/<project-id>/paper-preview.png` for six projects
- Modify: `dist/assets/js/content.js`
- Test: `tests/content.test.mjs`

**Interfaces:**
- Consumes: each project's existing public PDF
- Produces: optional `project.paper = { label: string, preview: string, pdf: string }`

- [ ] **Step 1: Add failing content-contract tests** asserting exactly six projects declare `paper`, every preview/PDF path exists, previews end in `.png`, and PDFs end in `.pdf`.
- [ ] **Step 2: Run `node --test tests/content.test.mjs`** and confirm failure because no `paper` metadata exists.
- [ ] **Step 3: Render page 1 of each selected PDF** to `paper-preview.png`, cropping nothing and using sufficient resolution for card display.
- [ ] **Step 4: Add `paper` metadata** to `retail-satisfaction-risk`, `education-rag`, `model-fine-tuning`, `data-cleaning`, `neural-network-optimization`, and `literacy-rag`.
- [ ] **Step 5: Run `node --test tests/content.test.mjs`** and confirm all content tests pass.
- [ ] **Step 6: Commit when Git is writable** with `git commit -m "Add academic paper preview assets"`.

### Task 2: Render Accessible Paper Previews

**Files:**
- Modify: `dist/assets/js/render.js`
- Test: `tests/interactions.test.mjs`

**Interfaces:**
- Consumes: `project.paper` from Task 1
- Produces: `renderProjectCard(project)` markup with optional `.paper-preview`, `.paper-link`, and unchanged `[data-project]` case-study button

- [ ] **Step 1: Add failing renderer tests** for preview image/link markup, safe target attributes, escaped labels, and omission when `paper` is absent.
- [ ] **Step 2: Run `node --test tests/interactions.test.mjs`** and confirm the preview test fails.
- [ ] **Step 3: Extend `renderProjectCard(project)`** to prepend the linked first-page image and add **View Full Paper PDF** before the existing case-study action when `paper` exists.
- [ ] **Step 4: Run `node --test tests/interactions.test.mjs`** and confirm all interaction tests pass.
- [ ] **Step 5: Commit when Git is writable** with `git commit -m "Render academic paper previews on project cards"`.

### Task 3: Style and Verify Responsive Cards

**Files:**
- Modify: `dist/assets/css/layout.css`
- Modify: `tests/static-a11y.test.mjs`

**Interfaces:**
- Consumes: Task 2 class names
- Produces: contained first-page images, clear paper action, and responsive project cards

- [ ] **Step 1: Add failing static assertions** for `.paper-preview`, contained image sizing, and visible focus treatment inherited by links.
- [ ] **Step 2: Run `node --test tests/static-a11y.test.mjs`** and confirm failure because paper styles are absent.
- [ ] **Step 3: Add card preview styles** using a white background, full-width top region, `object-fit: contain`, consistent borders, and a compact paper action row.
- [ ] **Step 4: Run `node --test`** and confirm the complete suite passes.
- [ ] **Step 5: Serve and inspect the portfolio** at desktop and mobile widths; confirm all six images are readable, links open matching PDFs, filters still work, and cards without papers remain unchanged.
- [ ] **Step 6: Commit when Git is writable** with `git commit -m "Style responsive academic paper previews"`.

### Task 4: Final Repository Verification

**Files:**
- Verify only; no expected product changes

**Interfaces:**
- Consumes: Tasks 1-3
- Produces: evidence that the feature meets the approved design

- [ ] **Step 1: Run `node --test`** and record zero failures.
- [ ] **Step 2: Verify all six PNG/PDF pairs** exist, are non-empty, and each PNG has a valid PNG signature.
- [ ] **Step 3: Inspect `git diff --check` and `git status --short`** to identify feature changes and keep the extracted `ZIP File/` untracked and out of commits.
- [ ] **Step 4: Commit the plan/spec when Git is writable** or report the exact Git permission blocker.
