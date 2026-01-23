/**
 * Categories Module - Category cards rendering
 */

/**
 * Render category cards HTML
 * @param {Array} categories - Array of category objects
 * @returns {string} HTML string
 */
export function renderCategoryCards(categories) {
  if (!categories || categories.length === 0) {
    return `
      <div class="empty-card">
        <div class="empty-card__icon">
          <svg width="48" height="48">
            <use href="./img/sprite.svg#icon-alert"></use>
          </svg>
        </div>
        <h3 class="empty-card__title">No categories found</h3>
        <p class="empty-card__text">Try selecting a different filter.</p>
      </div>
    `;
  }

  return `
    <ul class="categories-grid" data-categories>
      ${categories.map(category => renderCategoryCard(category)).join('')}
    </ul>
  `;
}

/**
 * Render a single category card
 * @param {Object} category - Category object
 * @returns {string} HTML string
 */
function renderCategoryCard(category) {
  const { name, filter, imgUrl } = category;

  return `
    <li class="category-card" data-category="${name}" data-filter="${filter}">
      <div class="category-card__image">
        <img src="${imgUrl}" alt="${name}" loading="lazy" />
      </div>
      <div class="category-card__overlay"></div>
      <div class="category-card__content">
        <h3 class="category-card__name">${name}</h3>
        <p class="category-card__type">${filter}</p>
      </div>
    </li>
  `;
}

/**
 * Initialize category card click handlers
 * @param {HTMLElement} container - Container element
 * @param {Function} onCategoryClick - Callback when category is clicked
 */
export function initCategoryCards(container, onCategoryClick) {
  const categoriesGrid = container.querySelector('[data-categories]');

  if (!categoriesGrid) {
    return;
  }

  categoriesGrid.addEventListener('click', event => {
    const card = event.target.closest('[data-category]');

    if (!card) {
      return;
    }

    const categoryName = card.dataset.category;
    const filter = card.dataset.filter;

    if (onCategoryClick) {
      onCategoryClick({ name: categoryName, filter });
    }
  });
}

/**
 * Render loading state for categories
 * @returns {string} HTML string
 */
export function renderCategoriesLoading() {
  return `
    <div class="exercises-section__loading">
      <div class="exercises-section__spinner"></div>
      <p>Loading categories...</p>
    </div>
  `;
}

/**
 * Render error state for categories
 * @param {string} message - Error message
 * @returns {string} HTML string
 */
export function renderCategoriesError(message = 'Failed to load categories') {
  return `
    <div class="exercises-section__error">
      <div class="exercises-section__error-icon">
        <svg width="48" height="48">
          <use href="./img/sprite.svg#icon-alert"></use>
        </svg>
      </div>
      <p>${message}</p>
      <button class="btn btn-secondary exercises-section__retry" data-retry>
        Try Again
      </button>
    </div>
  `;
}

export default {
  renderCategoryCards,
  initCategoryCards,
  renderCategoriesLoading,
  renderCategoriesError,
};
