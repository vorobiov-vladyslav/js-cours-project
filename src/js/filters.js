/**
 * Filters Module - Filter tabs logic
 */

const FILTER_TYPES = ['Muscles', 'Body parts', 'Equipment'];

/**
 * Render filter tabs HTML
 * @param {string} activeFilter - Currently active filter
 * @returns {string} HTML string
 */
export function renderFilterTabs(activeFilter = 'Muscles') {
  return `
    <div class="filter-tabs" data-filter-tabs>
      ${FILTER_TYPES.map(
        filter => `
        <button
          class="filter-tabs__btn ${filter === activeFilter ? 'active' : ''}"
          data-filter="${filter}"
          type="button"
        >
          ${filter}
        </button>
      `
      ).join('')}
    </div>
  `;
}

/**
 * Initialize filter tabs
 * @param {HTMLElement} container - Container element
 * @param {Function} onFilterChange - Callback when filter changes
 */
export function initFilterTabs(container, onFilterChange) {
  const tabsContainer = container.querySelector('[data-filter-tabs]');

  if (!tabsContainer) {
    return;
  }

  tabsContainer.addEventListener('click', event => {
    const button = event.target.closest('[data-filter]');

    if (!button || button.classList.contains('active')) {
      return;
    }

    // Update active state
    tabsContainer.querySelectorAll('.filter-tabs__btn').forEach(btn => {
      btn.classList.remove('active');
    });
    button.classList.add('active');

    // Call callback with new filter
    const filter = button.dataset.filter;
    if (onFilterChange) {
      onFilterChange(filter);
    }
  });
}

/**
 * Set active filter tab
 * @param {HTMLElement} container - Container element
 * @param {string} filter - Filter to activate
 */
export function setActiveFilter(container, filter) {
  const tabsContainer = container.querySelector('[data-filter-tabs]');

  if (!tabsContainer) {
    return;
  }

  tabsContainer.querySelectorAll('.filter-tabs__btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filter === filter);
  });
}

/**
 * Get the currently active filter
 * @param {HTMLElement} container - Container element
 * @returns {string|null}
 */
export function getActiveFilter(container) {
  const activeBtn = container.querySelector('.filter-tabs__btn.active');
  return activeBtn ? activeBtn.dataset.filter : null;
}

export { FILTER_TYPES };

export default {
  renderFilterTabs,
  initFilterTabs,
  setActiveFilter,
  getActiveFilter,
  FILTER_TYPES,
};
