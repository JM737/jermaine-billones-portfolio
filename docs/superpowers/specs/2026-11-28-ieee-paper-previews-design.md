# IEEE Paper Preview Design

## Intent

Help employers verify Jermaine Billones's academic work quickly by showing the first page of each available project paper directly on its portfolio card, with a link to open the complete PDF.

## Goals

- Add paper previews to the six projects that now have public PDFs: Customer Satisfaction Risk Analytics, Education RAG, Model Fine-Tuning, Data Cleaning, Neural Network Optimization, and Literacy RAG.
- Display a readable first-page image at the top of each applicable project card.
- Provide a clearly labelled **View Full Paper PDF** link that opens the corresponding local PDF in a new tab.
- Preserve the existing **View case study** dialog and project filtering.
- Keep the cards responsive, accessible, and visually consistent with the certificate previews.

## Non-goals

- Do not embed an interactive PDF viewer inside the page.
- Do not preview notebooks, spreadsheets, dashboards, or project plans in this change.
- Do not add paper previews to projects without a confirmed public PDF.
- Do not redesign the overall portfolio or project dialog.

## Constraints

- The site is static HTML, CSS, and JavaScript with project data in `dist/assets/js/content.js`.
- Preview images must be committed static assets so they work on GitHub Pages without a PDF-rendering service.
- Existing source PDFs remain in their project folders.
- Links must use relative paths, open safely in a new tab, and include useful accessible labels.

## Approaches Considered

1. **Preview on each project card — selected.** Employers see the paper immediately and the evidence stays connected to the project. The tradeoff is taller cards and additional image assets.
2. Preview only in the case-study dialog. This keeps cards compact but hides the paper until an extra interaction.
3. Separate Academic Papers section. This scales to many publications but separates evidence from the related project.

## Selected Design

- Add an optional `paper` object to applicable project entries with `preview`, `pdf`, and `label` fields.
- Render the preview only when `paper` exists, so projects without papers keep their current layout.
- Use a full-width, white-backed preview region at the top of the project card with the first page shown using `object-fit: contain`.
- The preview image itself and the **View Full Paper PDF** link both open the PDF in a new tab.
- Keep **View case study** as a secondary action below the paper link.
- Generate one optimized first-page image beside each PDF using a predictable filename such as `paper-preview.png`.
- Extend content and interaction tests to verify that paper paths exist, cards render valid links, and projects without papers do not render broken preview markup.

## Success Criteria

- Six project cards display their correct first-page previews.
- Every preview and **View Full Paper PDF** link opens the matching PDF.
- Cards remain usable at desktop, tablet, and mobile widths.
- All existing and new automated tests pass.
- A production-style local inspection shows no clipped paper images, broken links, or missing accessible labels.
