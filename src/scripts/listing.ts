const book = document.querySelector<HTMLElement>('.book')!;
const search = book.querySelector<HTMLInputElement>('input[type=search]')!;
const entries = [...book.querySelectorAll<HTMLElement>('.grid > .entry')];
const headings = [...book.querySelectorAll<HTMLElement>('.grid > .group')];
const buttons = [...book.querySelectorAll<HTMLButtonElement>('[data-filter]')];
let filter = 'all';

function apply() {
  const term = search.value.trim().toLowerCase();
  entries.forEach((entry) => {
    entry.hidden = !(filter === 'all' || entry.dataset.tag === filter) || !entry.textContent!.toLowerCase().includes(term);
  });
  // a heading stays while an entry of its group shows
  headings.forEach((heading) => { heading.hidden = !entries.some((entry) => !entry.hidden && entry.dataset.tag === heading.dataset.group); });
  book.querySelector<HTMLElement>('.empty')!.hidden = entries.some((entry) => !entry.hidden);
}

search.addEventListener('input', apply);
buttons.forEach((button) => button.addEventListener('click', () => {
  filter = button.dataset.filter!;
  buttons.forEach((it) => it.setAttribute('aria-pressed', String(it === button)));
  apply();
}));

export {};
