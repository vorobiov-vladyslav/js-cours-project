/**
 * Exercises Component
 */

import { getExercises } from './api.js';
import { renderPagination, hidePagination } from './pagination.js';
import { openExerciseModal } from './modal.js';
import { showError } from './notification.js';

let currentCategory = null;
let currentFilter = null;
let currentKeyword = '';
let currentPage = 1;
let onBackToCategories = null;

/**
 * Initialize exercises component
 * @param {Function} onBack - Callback when back button is clicked
 */
export function initExercises(onBack) {
  onBackToCategories = onBack;

  const backBtn = document.getElementById('exercises-back');
  const searchForm = document.getElementById('exercises-search-form');
  const searchInput = searchForm?.querySelector('input[name="keyword"]');
  const clearBtn = searchForm?.querySelector('.exercises__search-clear');

  if (backBtn) {
    backBtn.addEventListener('click', () => {
      currentCategory = null;
      currentFilter = null;
      currentKeyword = '';
      currentPage = 1;
      if (onBackToCategories) {
        onBackToCategories();
      }
    });
  }

  if (searchForm && searchInput) {
    // Handle search form submission
    searchForm.addEventListener('submit', event => {
      event.preventDefault();
      currentKeyword = searchInput.value.trim();
      currentPage = 1;
      loadExercises();
    });

    // Show/hide clear button based on input
    searchInput.addEventListener('input', () => {
      if (clearBtn) {
        clearBtn.hidden = !searchInput.value.trim();
      }
    });

    // Clear search
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        searchInput.value = '';
        clearBtn.hidden = true;
        currentKeyword = '';
        currentPage = 1;
        loadExercises();
      });
    }
  }
}

/**
 * Show exercises for a category
 * @param {string} categoryName - Category name
 * @param {string} filterType - Filter type (Muscles, Body parts, Equipment)
 */
export function showExercisesForCategory(categoryName, filterType) {
  currentCategory = categoryName;
  currentFilter = filterType;
  currentKeyword = '';
  currentPage = 1;

  // Update title
  const titleEl = document.getElementById('exercises-category-title');
  if (titleEl) {
    titleEl.textContent = categoryName;
  }

  // Clear search input
  const searchInput = document.querySelector('#exercises-search-form input[name="keyword"]');
  const clearBtn = document.querySelector('.exercises__search-clear');
  if (searchInput) searchInput.value = '';
  if (clearBtn) clearBtn.hidden = true;

  // Show exercises container, hide categories
  const categoriesContainer = document.getElementById('categories-container');
  const exercisesContainer = document.getElementById('exercises-container');

  if (categoriesContainer) categoriesContainer.hidden = true;
  if (exercisesContainer) exercisesContainer.hidden = false;

  loadExercises();
}

/**
 * Load and render exercises
 */
async function loadExercises() {
  const exercisesList = document.getElementById('exercises-list');
  const loader = document.getElementById('exercises-loader');
  const emptyState = document.getElementById('exercises-empty');
  const paginationContainer = document.getElementById('pagination');

  if (!exercisesList) {
    return;
  }

  // Show loader
  exercisesList.innerHTML = '';
  if (loader) loader.hidden = false;
  if (emptyState) emptyState.hidden = true;
  hidePagination(paginationContainer);

  try {
    // Build filter params based on filter type
    const params = {
      page: currentPage,
      limit: getExercisesLimit(),
    };

    if (currentKeyword) {
      params.keyword = currentKeyword;
    }

    // Map filter type to API parameter
    if (currentFilter && currentCategory) {
      const filterKey = getFilterKey(currentFilter);
      params[filterKey] = currentCategory;
    }

    const data = await getExercises(params);

    if (data.results.length === 0) {
      // Show empty state
      if (emptyState) emptyState.hidden = false;
      return;
    }

    // Render exercises
    exercisesList.innerHTML = data.results
      .map(exercise => createExerciseCard(exercise))
      .join('');

    // Add click handlers
    exercisesList.querySelectorAll('.exercise-card').forEach(card => {
      card.addEventListener('click', event => {
        // Don't open modal if clicking start button (handled separately)
        if (event.target.closest('.exercise-card__start')) {
          return;
        }
      });

      // Start button opens modal
      const startBtn = card.querySelector('.exercise-card__start');
      if (startBtn) {
        startBtn.addEventListener('click', () => {
          const exerciseId = card.dataset.id;
          openExerciseModal(exerciseId);
        });
      }
    });

    // Render pagination
    renderPagination({
      container: paginationContainer,
      currentPage: data.page,
      totalPages: data.totalPages,
      onPageChange: page => {
        currentPage = page;
        loadExercises();
      },
    });
  } catch (error) {
    console.error('Error loading exercises:', error);
    showError('Failed to load exercises. Please try again.');
    exercisesList.innerHTML = '<li class="exercises__error">Failed to load exercises</li>';
  } finally {
    if (loader) loader.hidden = true;
  }
}

/**
 * Create exercise card HTML
 * @param {Object} exercise - Exercise data
 * @returns {string} - HTML string
 */
function createExerciseCard(exercise) {
  return `
    <li class="exercises__item">
      <article class="exercise-card" data-id="${exercise._id}">
        <div class="exercise-card__header">
          <span class="exercise-card__badge">Workout</span>
          <div class="exercise-card__rating">
            <span class="exercise-card__rating-value">${exercise.rating?.toFixed(1) || '0.0'}</span>
            <svg class="exercise-card__star" width="14" height="14">
              <use href="./img/icons.svg#icon-star-filled"></use>
            </svg>
          </div>
          <button class="exercise-card__start" type="button" aria-label="Start exercise">
            Start
            <svg class="exercise-card__arrow" width="16" height="16">
              <use href="./img/icons.svg#icon-arrow"></use>
            </svg>
          </button>
        </div>

        <div class="exercise-card__body">
          <div class="exercise-card__icon">
            <svg width="14" height="16">
              <use href="./img/icons.svg#icon-running"></use>
            </svg>
          </div>
          <h3 class="exercise-card__title">${exercise.name}</h3>
        </div>

        <ul class="exercise-card__meta">
          <li class="exercise-card__meta-item">
            <span class="exercise-card__meta-label">Burned calories:</span>
            <span class="exercise-card__meta-value">${exercise.burnedCalories}/${exercise.time} min</span>
          </li>
          <li class="exercise-card__meta-item">
            <span class="exercise-card__meta-label">Body part:</span>
            <span class="exercise-card__meta-value">${exercise.bodyPart}</span>
          </li>
          <li class="exercise-card__meta-item">
            <span class="exercise-card__meta-label">Target:</span>
            <span class="exercise-card__meta-value">${exercise.target}</span>
          </li>
        </ul>
      </article>
    </li>
  `;
}

/**
 * Get filter key for API
 * @param {string} filterType - Filter type from category
 * @returns {string} - API parameter key
 */
function getFilterKey(filterType) {
  const filterMap = {
    'Muscles': 'muscles',
    'Body parts': 'bodypart',
    'Equipment': 'equipment',
  };
  return filterMap[filterType] || 'muscles';
}

/**
 * Get exercises limit based on screen size
 * @returns {number} - Items per page
 */
function getExercisesLimit() {
  const width = window.innerWidth;
  if (width >= 1440) return 10; // Desktop
  if (width >= 768) return 8; // Tablet
  return 8; // Mobile
}
