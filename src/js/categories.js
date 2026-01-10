/**
 * Categories / Filters Component
 */

import { getFilters } from './api.js';
import { renderPagination, hidePagination } from './pagination.js';
import { showError } from './notification.js';

let currentFilter = 'Muscles';
let currentPage = 1;
let onCategorySelect = null;

/**
 * Initialize categories component
 * @param {Function} onSelect - Callback when category is selected
 */
export function initCategories(onSelect) {
  onCategorySelect = onSelect;

  const filterBtns = document.querySelectorAll('[data-filter]');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active state
      filterBtns.forEach(b => {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');

      // Load new filter
      currentFilter = btn.dataset.filter;
      currentPage = 1;
      loadCategories();
    });
  });

  // Load initial categories
  loadCategories();
}

/**
 * Load and render categories
 */
async function loadCategories() {
  const categoriesContainer = document.getElementById('categories-container');
  const categoriesList = document.getElementById('categories-list');
  const loader = document.getElementById('categories-loader');
  const paginationContainer = document.getElementById('pagination');
  const exercisesContainer = document.getElementById('exercises-container');

  if (!categoriesContainer || !categoriesList) {
    return;
  }

  // Show categories, hide exercises
  categoriesContainer.hidden = false;
  if (exercisesContainer) exercisesContainer.hidden = true;

  // Show loader
  categoriesList.innerHTML = '';
  if (loader) loader.hidden = false;
  hidePagination(paginationContainer);

  try {
    const data = await getFilters({
      filter: currentFilter,
      page: currentPage,
      limit: getCategoriesLimit(),
    });

    // Render categories
    categoriesList.innerHTML = data.results
      .map(category => createCategoryCard(category))
      .join('');

    // Add click handlers
    categoriesList.querySelectorAll('.category-card').forEach(card => {
      card.addEventListener('click', () => {
        const name = card.dataset.name;
        const filter = card.dataset.filter;
        if (onCategorySelect) {
          onCategorySelect(name, filter);
        }
      });
    });

    // Render pagination
    renderPagination({
      container: paginationContainer,
      currentPage: data.page,
      totalPages: data.totalPages,
      onPageChange: page => {
        currentPage = page;
        loadCategories();
      },
    });
  } catch (error) {
    console.error('Error loading categories:', error);
    showError('Failed to load categories. Please try again.');
    categoriesList.innerHTML = '<li class="categories__error">Failed to load categories</li>';
  } finally {
    if (loader) loader.hidden = true;
  }
}

/**
 * Create category card HTML
 * @param {Object} category - Category data
 * @returns {string} - HTML string
 */
function createCategoryCard(category) {
  return `
    <li class="categories__item">
      <button
        class="category-card"
        type="button"
        data-name="${category.name}"
        data-filter="${category.filter}"
        style="background-image: linear-gradient(rgba(17, 17, 17, 0.5), rgba(17, 17, 17, 0.5)), url('${category.imgURL}')"
      >
        <span class="category-card__name">${category.name}</span>
        <span class="category-card__filter">${category.filter}</span>
      </button>
    </li>
  `;
}

/**
 * Get categories limit based on screen size
 * @returns {number} - Items per page
 */
function getCategoriesLimit() {
  const width = window.innerWidth;
  if (width >= 1440) return 12; // Desktop: 4 columns x 3 rows
  if (width >= 768) return 12; // Tablet: 3 columns x 4 rows
  return 9; // Mobile: 1 column x 9 items
}

/**
 * Show categories view (when going back from exercises)
 */
export function showCategories() {
  const categoriesContainer = document.getElementById('categories-container');
  const exercisesContainer = document.getElementById('exercises-container');

  if (categoriesContainer) categoriesContainer.hidden = false;
  if (exercisesContainer) exercisesContainer.hidden = true;

  // Reload categories to refresh pagination
  loadCategories();
}
