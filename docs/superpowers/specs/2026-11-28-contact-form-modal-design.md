# Contact Form Modal Design

## Intent

Let employers contact Jermaine without leaving the portfolio while preserving a visible, copyable email fallback.

## Goals

- Replace the direct `mailto:` action with an accessible modal contact form.
- Collect name, email, subject, and message.
- Submit securely to Jermaine through Formspree without adding a custom backend.
- Show clear sending, success, and error states.
- Keep `jm.billones028@gmail.com` visible with a copy-email action.
- Match the portfolio's dark blue visual system and responsive navigation.

## Non-goals

- No custom email server, database, inbox, account system, or attachment upload.
- No storage of submitted messages in the portfolio repository.

## Approaches considered

1. `mailto:` composition: simplest, but depends on the visitor having a configured email application.
2. Formspree modal: selected because visitors can send a message directly from the portfolio without a custom backend.

## Interaction

- Clicking **Email me** opens the modal and focuses the first field.
- Escape, the close button, or clicking the backdrop closes it when submission is not in progress.
- Client-side validation checks required fields and email format.
- Submission uses `fetch` to the configured Formspree endpoint.
- Success replaces the form status with a confirmation and resets the fields.
- Failure preserves the message and offers the visible email fallback.
- Focus returns to the Email me button after closing.

## Accessibility and safety

- Use a native `<dialog>` with a labelled heading and descriptive text.
- Every field has a visible label and meaningful autocomplete metadata.
- Status messages use an appropriate live region.
- Disable repeated submissions while sending.
- Keep Formspree's spam protection available; do not expose private keys because Formspree form IDs are intended for client-side forms.

## Constraint

Implementation requires the exact Formspree form endpoint, such as `https://formspree.io/f/xxxxxxxx`, before public deployment can send messages.
