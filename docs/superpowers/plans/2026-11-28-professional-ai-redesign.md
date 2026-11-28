# Professional AI Portfolio Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redesign the existing static e-portfolio and résumé with a professional black/electric-blue AI visual system, a performant animated neural-network background, and individual icons for programming languages and software frameworks only.

**Architecture:** Preserve the existing static HTML/CSS/ES-module structure and content-driven project rendering. Add a focused `network-background.js` module for animation, keep design tokens in `base.css`, keep page composition in `layout.css`, and store language/framework SVGs locally under a dedicated asset directory. The résumé will use semantic grouped lists so icon-bearing languages/frameworks and text-only tools/AI skills remain distinct.

**Tech Stack:** HTML5, CSS3, JavaScript ES modules, Canvas 2D, local SVG assets, Node.js built-in test runner

**Spec:** `docs/superpowers/specs/2026-11-28-professional-ai-redesign-design.md`

## Global Constraints

- Preserve all existing project data, IEEE paper previews, credential previews, filters, dialogs, external links, and contact content.
- Keep the current static deployment structure rooted at `dist/`; do not introduce a framework or build step.
- Use a true near-black background (`#05080d` target), electric blue as the primary accent, and cyan/violet only as restrained supporting accents.
- Give individual icons only to programming languages and software frameworks; tools, databases, cloud platforms, libraries, and AI concepts remain text-only.
- Store production icons locally and retain visible text labels so the résumé never depends on an icon for meaning.
- Keep animation behind content, non-interactive, lightweight, responsive, paused while hidden, and static/disabled for `prefers-reduced-motion`.
- Preserve keyboard focus, semantic landmarks, minimum 16px base text, mobile navigation, reduced-motion support, and a white-paper print mode.
- Do not add invented projects, metrics, employment, education, credentials, skill levels, proficiency bars, or custom icons for RAG/NLP.

## Review Focus

- A device reporting `prefers-reduced-motion: reduce` must receive a static background and no animation loop.
- A hidden browser tab must stop animation work and resume safely when visible again.
- A small mobile viewport must reduce network density and collapse the résumé without horizontal overflow.
- Missing or slow-loading SVG assets must leave readable language/framework names and stable layout.
- Printing the résumé must remove navigation/animation, use white paper and dark text, and retain compact readable group structure.

---

### Task 1: Lock the redesign structure and accessibility contract

**Files:**
- Modify: `tests/static-a11y.test.mjs`
- Modify: `dist/index.html`
- Modify: `dist/resume.html`

**Interfaces:**
- Consumes: existing IDs used by `dist/assets/js/app.js` (`project-grid`, `credential-grid`, filter containers, and dialog IDs)
- Produces: `.network-background` canvas hook, `.hero-visual` composition hook, `.skill-icon-list`, `.skill-text-list`, and `#print-resume` control for later styling/behavior

- [ ] **Step 1: Add failing static contract tests**

Assert that both pages retain exactly one `<h1>`, semantic landmarks, skip links, and existing destinations; assert that `index.html` contains an `aria-hidden="true"` network canvas; assert that `resume.html` contains icon lists only for Languages and Frameworks, text-only Tools and Data/AI groups, and a print control.

- [ ] **Step 2: Run the targeted test and confirm failure**

Run: `node --test tests/static-a11y.test.mjs`

Expected: FAIL because the network canvas, redesigned skill groups, and print control do not exist.

- [ ] **Step 3: Restructure `dist/index.html` without changing dynamic hooks or visible claims**

Add the decorative canvas, hero visual container, improved header/action markup, open technical-focus rail, and consistent section wrappers. Preserve current section IDs, headings, project/credential containers, links, dialog semantics, and exact professional claims.

- [ ] **Step 4: Restructure `dist/resume.html` into the approved recruiter layout**

Create a résumé masthead and two-column body. Split technical skills into Languages (icon list), Frameworks (icon list), Tools and platforms (text list), and Data and AI (text list). Preserve the current skill values, projects, education (`Jose Rizal University / Expected 2027`), and credentials; add a button with `id="print-resume"` and accessible label.

- [ ] **Step 5: Run the targeted test and confirm it passes**

Run: `node --test tests/static-a11y.test.mjs`

Expected: PASS.

- [ ] **Step 6: Commit the semantic redesign skeleton**

```bash
git add dist/index.html dist/resume.html tests/static-a11y.test.mjs
git commit -m "feat: restructure portfolio and resume layouts"
```

### Task 2: Implement the shared black/electric-blue visual system

**Files:**
- Modify: `dist/assets/css/base.css`
- Modify: `dist/assets/css/layout.css`
- Modify: `tests/static-a11y.test.mjs`

**Interfaces:**
- Consumes: structural class hooks introduced by Task 1 and existing rendered classes from `dist/assets/js/render.js`
- Produces: reusable color, spacing, typography, surface, focus, responsive, motion, and print rules used by both pages

- [ ] **Step 1: Extend failing CSS contract tests**

Assert the near-black background token, electric-blue primary accent, visible `:focus-visible`, `.network-background` fixed layering with `pointer-events:none`, résumé grid breakpoint, skill-icon sizing, and print rules that switch to white/dark and hide interactive chrome.

- [ ] **Step 2: Run the targeted test and confirm failure**

Run: `node --test tests/static-a11y.test.mjs`

Expected: FAIL because the new design tokens and layout rules are absent.

- [ ] **Step 3: Rebuild `base.css` as the shared design-token layer**

Define exact background/surface/text/border/accent tokens, typography scale, buttons, focus treatment, reduced-motion handling, and global background/content stacking. Keep body text at 16px or larger and maintain AA-oriented contrast.

- [ ] **Step 4: Rebuild `layout.css` around the approved composition**

Implement the quiet header, asymmetric hero, neural visual framing, open technical-focus rail, refined project/credential preview cards, dialog, about/contact layout, two-column résumé, individual icon items, text-only skill lists, mobile collapse, and print layout. Preserve `.paper-preview`, `.project-actions`, and other selectors required by current render output/tests.

- [ ] **Step 5: Run the targeted test and full suite**

Run: `node --test tests/*.test.mjs`

Expected: all tests PASS.

- [ ] **Step 6: Commit the visual system**

```bash
git add dist/assets/css/base.css dist/assets/css/layout.css tests/static-a11y.test.mjs
git commit -m "feat: apply professional AI visual system"
```

### Task 3: Add the performant neural-network background

**Files:**
- Create: `dist/assets/js/network-background.js`
- Modify: `dist/assets/js/app.js`
- Create: `tests/network-background.test.mjs`

**Interfaces:**
- Produces: `createNetworkBackground(canvas, options?) -> { start(): void, stop(): void, resize(): void, destroy(): void }`
- Produces pure helpers `densityForViewport(width) -> number` and `shouldAnimate(reducedMotion, visibilityState) -> boolean` for deterministic tests
- Consumes: `.network-background` canvas from Task 1

- [ ] **Step 1: Write failing unit tests for motion policy and density**

Test that density decreases below the mobile breakpoint, remains capped on wide screens, `shouldAnimate(true, 'visible')` is false, `shouldAnimate(false, 'hidden')` is false, and `shouldAnimate(false, 'visible')` is true.

- [ ] **Step 2: Run the new test and confirm failure**

Run: `node --test tests/network-background.test.mjs`

Expected: FAIL because `network-background.js` does not exist.

- [ ] **Step 3: Implement the Canvas animation controller**

Use slowly drifting nodes, distance-limited edges, and occasional edge pulses. Cap device pixel ratio and node count; use `requestAnimationFrame`; make the canvas non-interactive; respond to resize, visibility changes, and reduced-motion changes; draw one static frame when motion is disabled.

- [ ] **Step 4: Initialize the controller from `app.js`**

Create the controller only when the canvas exists, start it after DOM parsing, and register cleanup without altering filters, dialog actions, or mobile navigation behavior.

- [ ] **Step 5: Run the network tests and full suite**

Run: `node --test tests/network-background.test.mjs tests/*.test.mjs`

Expected: all tests PASS.

- [ ] **Step 6: Commit the animation**

```bash
git add dist/assets/js/network-background.js dist/assets/js/app.js tests/network-background.test.mjs
git commit -m "feat: add animated neural network background"
```

### Task 4: Add local language and framework icons to the résumé

**Files:**
- Create: `dist/assets/icons/skills/java.svg`
- Create: `dist/assets/icons/skills/python.svg`
- Create: `dist/assets/icons/skills/php.svg`
- Create: `dist/assets/icons/skills/javascript.svg`
- Create: `dist/assets/icons/skills/sql.svg`
- Create: `dist/assets/icons/skills/dart.svg`
- Create: `dist/assets/icons/skills/kotlin.svg`
- Create: `dist/assets/icons/skills/laravel.svg`
- Create: `dist/assets/icons/skills/flask.svg`
- Create: `dist/assets/icons/skills/flutter.svg`
- Modify: `dist/resume.html`
- Modify: `tests/static-a11y.test.mjs`

**Interfaces:**
- Consumes: `.skill-icon-list` and icon item markup from Task 1
- Produces: locally available, consistently sized SVG brand marks with adjacent visible text labels

- [ ] **Step 1: Add failing icon-boundary tests**

Assert that the ten expected local SVG paths exist, that every icon is referenced beside its visible language/framework name, and that Tools/Data and AI groups contain no `<img>` or custom icon markup.

- [ ] **Step 2: Run the targeted test and confirm failure**

Run: `node --test tests/static-a11y.test.mjs`

Expected: FAIL because the SVG assets do not exist.

- [ ] **Step 3: Add optimized local SVG assets**

Use recognizable brand marks for Java, Python, PHP, JavaScript, Dart, Kotlin, Laravel, Flask, and Flutter. Use a neutral database-language glyph for SQL, labeled visibly as SQL; do not create icons for tools, databases listed as platforms, libraries, RAG, NLP, or other AI concepts. Keep SVG view boxes and dimensions consistent and include source/license notes where required by the selected icon source.

- [ ] **Step 4: Wire the SVGs into `resume.html`**

Use decorative empty-alt images only when an adjacent visible label provides the name; provide stable dimensions to prevent layout shift. Do not turn the items into proficiency indicators.

- [ ] **Step 5: Add the print action**

Attach a small inline script or focused résumé module so `#print-resume` calls `window.print()`; ensure the button is hidden in print CSS.

- [ ] **Step 6: Run the full suite**

Run: `node --test tests/*.test.mjs`

Expected: all tests PASS, with no icon markup in Tools or Data/AI.

- [ ] **Step 7: Commit résumé icons and print behavior**

```bash
git add dist/assets/icons/skills dist/resume.html tests/static-a11y.test.mjs
git commit -m "feat: add language and framework icons to resume"
```

### Task 5: Browser fidelity, interaction, responsive, and print verification

**Files:**
- Modify as needed: `dist/index.html`
- Modify as needed: `dist/resume.html`
- Modify as needed: `dist/assets/css/base.css`
- Modify as needed: `dist/assets/css/layout.css`
- Modify as needed: `dist/assets/js/network-background.js`
- Modify as needed: `dist/assets/js/app.js`

**Interfaces:**
- Consumes: completed Tasks 1–4
- Produces: verified desktop/mobile/print implementation matching the approved concepts and specification

- [ ] **Step 1: Run the complete automated suite**

Run: `node --test tests/*.test.mjs`

Expected: all tests PASS.

- [ ] **Step 2: Serve `dist/` locally and verify the portfolio in Browser/IAB**

Check desktop first viewport, all page sections, project/credential filters, project dialog, credential dialog, paper preview/PDF actions, mobile menu, focus order, and external links. Confirm the animated canvas stays behind content and does not intercept input.

- [ ] **Step 3: Verify responsive states**

Inspect at approximately 1440px desktop, 768px tablet, and 390px mobile widths. Confirm no horizontal overflow, readable headings, stable previews, appropriate network density, and a single-column résumé on mobile.

- [ ] **Step 4: Verify reduced motion and hidden-tab handling**

Emulate reduced motion and confirm one static frame/no running loop. Switch tab visibility and confirm animation pauses and resumes without duplicated loops.

- [ ] **Step 5: Verify print preview**

Open résumé print preview and confirm white background, dark readable text, hidden navigation/print button/animation, retained section hierarchy, and no clipped content.

- [ ] **Step 6: Capture implementation screenshots and perform visual comparison**

Capture the portfolio first viewport and résumé at the accepted concept proportions. Inspect both concept and implementation images with `view_image`; compare copy, composition, typography, palette, icon boundaries, spacing, container model, animation framing, and responsive behavior. Record and fix every material mismatch.

- [ ] **Step 7: Run above-the-fold copy diff and final regression suite**

Confirm the existing hero/navigation copy was not invented, removed, or renamed except for approved structural presentation. Run `node --test tests/*.test.mjs` again and require all tests to pass.

- [ ] **Step 8: Commit final fidelity fixes**

```bash
git add dist tests
git commit -m "fix: complete portfolio redesign fidelity pass"
```

