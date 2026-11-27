export const shouldCloseDialog = (event) => event.key === 'Escape';

export function createDialogController(dialog) {
  let trigger = null;
  const title = dialog.querySelector('#dialog-title');
  const kicker = dialog.querySelector('#dialog-kicker');
  const content = dialog.querySelector('#dialog-content');
  const closeButton = dialog.querySelector('.dialog-close');

  const closeDialog = () => {
    dialog.close();
    trigger?.focus();
    trigger = null;
  };
  const openDialog = (source, detail) => {
    trigger = source;
    title.textContent = detail.title;
    kicker.textContent = detail.kicker;
    content.innerHTML = detail.html;
    dialog.showModal();
    closeButton.focus();
  };
  closeButton.addEventListener('click', closeDialog);
  dialog.addEventListener('click', (event) => { if (event.target === dialog) closeDialog(); });
  dialog.addEventListener('cancel', (event) => { event.preventDefault(); closeDialog(); });
  return { openDialog, closeDialog };
}

