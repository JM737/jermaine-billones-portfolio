export const filterItems = (items, category) => category === 'All' ? [...items] : items.filter((item) => item.category === category);
export const emptyStateMarkup = (label) => `<p class="empty-state">No ${label} match this filter yet.</p>`;

export function categoriesFor(items) {
  return ['All', ...new Set(items.map(({ category }) => category))];
}

