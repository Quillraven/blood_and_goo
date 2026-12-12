const book = document.querySelector<HTMLElement>('.book')!;
const search = book.querySelector<HTMLInputElement>('input[type=search]')!;
const entries = [...book.querySelectorAll<HTMLElement>('.grid > .entry')];
const buttons = [...book.querySelectorAll<HTMLButtonElement>('[data-filter]')];
const dialog = book.querySelector('dialog')!;
let filter = 'all';

function apply() {
  const term = search.value.trim().toLowerCase();
  entries.forEach((entry) => {
    entry.hidden = !(filter === 'all' || entry.dataset.tag === filter) || !entry.textContent!.toLowerCase().includes(term);
  });
  book.querySelector<HTMLElement>('.empty')!.hidden = entries.some((entry) => !entry.hidden);
}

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

search.addEventListener('input', apply);
buttons.forEach((button) => button.addEventListener('click', () => {
  filter = button.dataset.filter!;
  buttons.forEach((it) => it.setAttribute('aria-pressed', String(it === button)));
  apply();
}));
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
