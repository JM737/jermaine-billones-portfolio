# Skill Logo Normalization Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Normalize the résumé skill logos and spacing without changing the confirmed stack.

**Architecture:** Retain local SVG assets and the existing semantic skill lists. Update the JavaScript SVG branding and use CSS classes for shared sizing plus limited optical corrections.

**Tech Stack:** Static HTML, CSS, SVG, Node.js tests

**Spec:** `docs/superpowers/specs/2026-11-28-skill-logo-normalization-design.md`

## Global Constraints

- Keep all existing skill names.
- Keep Data and AI skills text-only.
- Use only local icon assets.

## Review Focus

- Wide and narrow logos should appear balanced without distortion.
- The grid should remain readable on desktop and mobile.
- JavaScript should retain recognizable yellow branding.
- Icon text labels must remain present.
- Print styling must remain compact and legible.

---

### Task 1: Normalize skill logo presentation

**Files:**
- Modify: `tests/static-a11y.test.mjs`
- Modify: `dist/resume.html`
- Modify: `dist/assets/css/layout.css`
- Modify: `dist/assets/icons/skills/javascript.svg`

**Interfaces:**
- Consumes: Existing `.skill-icon-list` markup and local SVG assets.
- Produces: Responsive normalized skill rows with optical logo classes.

- [ ] **Step 1: Write failing structural tests for the normalized grid and icon classes.**
- [ ] **Step 2: Run the targeted test and confirm it fails.**
- [ ] **Step 3: Apply shared and per-logo sizing, tighten the grid, and correct JavaScript branding.**
- [ ] **Step 4: Run the targeted test and the complete suite.**
- [ ] **Step 5: Review the changed files and report the verified result.**

