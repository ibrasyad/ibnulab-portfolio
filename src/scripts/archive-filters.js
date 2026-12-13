import { buildArchiveSearch, parseArchiveFilterState } from '../lib/archive-filter-state.mjs';

const root = document.querySelector('[data-writing-archive]');
if (root && root.querySelector('[data-archive-list]')) {
  const category = root.querySelector('[data-filter-category]');
  const tags = root.querySelector('[data-filter-tags]');
  const list = root.querySelector('[data-archive-list]');
  const rows = [...list.querySelectorAll('[data-archive-row]')];
  const status = root.querySelector('[data-filter-status]');
  const pagination = root.querySelector('[data-filter-pagination]');
  const pageLabel = root.querySelector('[data-filter-page]');
  const previous = root.querySelector('[data-filter-previous]');
  const next = root.querySelector('[data-filter-next]');
  const clear = root.querySelector('[data-filter-clear]');
  const dateFrom = root.querySelector('[data-filter-from]');
  const dateTo = root.querySelector('[data-filter-to]');
  const empty = root.querySelector('[data-filter-empty]');
  const pageSize = 10;
  const categories = [...category.options].map((option) => option.value).filter(Boolean);
  const tagInputs = [...tags.querySelectorAll('input[type="checkbox"]')];
  const availableTags = tagInputs.map((input) => input.value).filter(Boolean);
  const records = rows.map((element) => ({
    element,
    category: element.dataset.category,
    tags: (element.dataset.tags || '').split(' ').filter(Boolean),
    published: element.dataset.published || '',
  }));
  const readState = () => parseArchiveFilterState(new URLSearchParams(location.search), categories, availableTags);
  let state = readState();

  function render({ updateUrl = false, announce = true } = {}) {
    const matches = records.filter(({ category: itemCategory, tags: itemTags, published }) =>
      (!state.category || itemCategory === state.category) &&
      state.tags.every((tag) => itemTags.includes(tag)) &&
      (!state.dateFrom || published >= state.dateFrom) &&
      (!state.dateTo || published <= state.dateTo),
    );
    const pages = Math.max(1, Math.ceil(matches.length / pageSize));
    const rawPage = new URLSearchParams(location.search).get('page');
    const requestedPage = rawPage === null ? 1 : Number(rawPage);
    state.page = Math.min(state.page, pages);
    const start = (state.page - 1) * pageSize;
    const visible = new Set(matches.slice(start, start + pageSize).map(({ element }) => element));
    for (const { element } of records) element.hidden = !visible.has(element);
    category.value = state.category;
    for (const input of tagInputs) input.checked = state.tags.includes(input.value);
    dateFrom.value = state.dateFrom || '';
    dateTo.value = state.dateTo || '';
    pageLabel.textContent = `Page ${state.page} of ${pages}`;
    previous.disabled = state.page <= 1;
    next.disabled = state.page >= pages;
    pagination.hidden = matches.length === 0;
    empty.hidden = matches.length !== 0;
    clear.hidden = !state.category && state.tags.length === 0 && !state.dateFrom && !state.dateTo;
    if (announce) status.textContent = `${matches.length} ${matches.length === 1 ? 'piece' : 'pieces'} found.`;
    if (updateUrl) {
      const query = buildArchiveSearch(state);
      history.pushState({}, '', query ? `/writing/?${query}` : '/writing/');
    } else if (rawPage !== null && state.page !== requestedPage) {
      // Keep invalid or out-of-range page URLs aligned with the visible results.
      const query = buildArchiveSearch(state);
      history.replaceState({}, '', query ? `/writing/?${query}` : '/writing/');
    }
  }

  function updateFromControls() {
    state = {
      category: category.value,
      tags: tagInputs.filter((input) => input.checked).map((input) => input.value),
      dateFrom: dateFrom.value,
      dateTo: dateTo.value,
      page: 1,
    };
    render({ updateUrl: true });
  }

  category.addEventListener('change', updateFromControls);
  tags.addEventListener('change', updateFromControls);
  dateFrom.addEventListener('change', updateFromControls);
  dateTo.addEventListener('change', updateFromControls);
  previous.addEventListener('click', () => { state.page--; render({ updateUrl: true }); });
  next.addEventListener('click', () => { state.page++; render({ updateUrl: true }); });
  clear.addEventListener('click', () => {
    state = { category: '', tags: [], dateFrom: '', dateTo: '', page: 1 };
    render({ updateUrl: true });
    category.focus();
  });
  window.addEventListener('popstate', () => { state = readState(); render(); });
  root.querySelector('[data-filter-controls]').hidden = false;
  root.classList.add('has-js');
  render({ announce: false });
}
