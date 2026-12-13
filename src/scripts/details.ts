const entries = [...document.querySelectorAll<HTMLElement>('.grid > .entry')];
const dialog = document.querySelector<HTMLDialogElement>('dialog.details')!;

// the address names the open entry, so that it can be shared and Back closes the dialog
function showFromAddress() {
  const entry = entries.find((it) => `#${it.id}` === location.hash);
  if (!entry) {
    if (dialog.open) dialog.close();
    return;
  }
  const detail = document.createElement('div');
  detail.className = `${entry.className} detail`;
  detail.innerHTML = entry.innerHTML;
  dialog.lastElementChild!.replaceChildren(detail);
  if (!dialog.open) dialog.showModal();
}

// opening by click must not jump to the entry, as following its anchor would
entries.forEach((entry) => entry.addEventListener('click', (event) => {
  if (event.ctrlKey || event.metaKey || event.shiftKey) return;
  event.preventDefault();
  history.pushState({ opened: true }, '', `#${entry.id}`);
  showFromAddress();
}));
dialog.addEventListener('close', () => {
  if (!location.hash) return;
  // leaves the history as it was before opening; a shared link only loses its hash
  if (history.state?.opened) history.back();
  else history.replaceState(null, '', location.pathname);
});
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});
addEventListener('hashchange', showFromAddress);
addEventListener('popstate', showFromAddress);
showFromAddress();

export {};
