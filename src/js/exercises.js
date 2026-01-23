/**
 * Exercises Module - Exercise cards rendering
 */

import { isFavorite } from './storage.js';

/**
 * Render exercise cards HTML
 * @param {Array} exercises - Array of exercise objects
 * @param {Object} options - Options
 * @param {boolean} options.showDelete - Show delete button (for favorites page)
 * @returns {string} HTML string
 */
export function renderExerciseCards(exercises, options = {}) {
  const { showDelete = false } = options;

  if (!exercises || exercises.length === 0) {
    return `
      <div class="empty-card">
        <div class="empty-card__icon">
          <svg width="48" height="48">
            <use href="./img/sprite.svg#icon-alert"></use>
          </svg>
        </div>
        <h3 class="empty-card__title">No exercises found</h3>
        <p class="empty-card__text">Try adjusting your search or filters.</p>
      </div>
    `;
  }

  return `
    <ul class="exercises-grid" data-exercises>
      ${exercises.map(exercise => renderExerciseCard(exercise, showDelete)).join('')}
    </ul>
  `;
}

/**
 * Render a single exercise card
 * @param {Object} exercise - Exercise object
 * @param {boolean} showDelete - Show delete button
 * @returns {string} HTML string
 */
function renderExerciseCard(exercise, showDelete = false) {
  const {
    _id,
    name,
    rating,
    burnedCalories,
    bodyPart,
    target,
    time,
  } = exercise;

  const isFav = isFavorite(_id);

  return `
    <li class="exercise-card" data-exercise-id="${_id}">
      <div class="exercise-card__header">
        <span class="exercise-card__badge">WORKOUT</span>
        <div class="exercise-card__actions">
          ${
            showDelete
              ? `
            <button type="button" class="exercise-card__delete" data-delete="${_id}" aria-label="Remove from favorites">
              <svg width="16" height="16">
                <use href="./img/sprite.svg#icon-trash"></use>
              </svg>
            </button>
          `
              : ''
          }
        </div>
      </div>

      <div class="exercise-card__title-row">
        <h3 class="exercise-card__name">
          <span class="exercise-card__name-icon">
            <svg width="14" height="14">
              <use href="./img/sprite.svg#icon-running"></use>
            </svg>
          </span>
          <span class="exercise-card__name-text">${capitalizeFirst(name)}</span>
        </h3>
        <div class="exercise-card__rating">
          <span class="exercise-card__rating-value">${rating ? rating.toFixed(1) : '0.0'}</span>
          <svg class="exercise-card__rating-star" width="14" height="14">
            <use href="./img/sprite.svg#icon-star"></use>
          </svg>
        </div>
      </div>

      <div class="exercise-card__meta">
        <p class="exercise-card__meta-item">
          Burned calories: <span>${burnedCalories || time * 3 || '---'}</span>
        </p>
        <p class="exercise-card__meta-item">
          Body part: <span>${capitalizeFirst(bodyPart) || '---'}</span>
        </p>
        <p class="exercise-card__meta-item">
          Target: <span>${capitalizeFirst(target) || '---'}</span>
        </p>
      </div>

      <button class="btn-start exercise-card__start" type="button" data-start="${_id}">
        Start
        <svg width="16" height="16">
          <use href="./img/sprite.svg#icon-arrow-right"></use>
        </svg>
      </button>
    </li>
  `;
}

/**
 * Capitalize first letter of a string
 * @param {string} str - String to capitalize
 * @returns {string}
 */
function capitalizeFirst(str) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

/**
 * Initialize exercise card click handlers
 * @param {HTMLElement} container - Container element
 * @param {Object} callbacks - Callback functions
 * @param {Function} callbacks.onStart - Callback when Start button is clicked
 * @param {Function} callbacks.onDelete - Callback when Delete button is clicked
 */
export function initExerciseCards(container, callbacks = {}) {
  const { onStart, onDelete } = callbacks;

  const exercisesGrid = container.querySelector('[data-exercises]');

  if (!exercisesGrid) {
    return;
  }

  exercisesGrid.addEventListener('click', event => {
    // Handle Start button click
    const startBtn = event.target.closest('[data-start]');
    if (startBtn && onStart) {
      const exerciseId = startBtn.dataset.start;
      onStart(exerciseId);
      return;
    }

    // Handle Delete button click
    const deleteBtn = event.target.closest('[data-delete]');
    if (deleteBtn && onDelete) {
      const exerciseId = deleteBtn.dataset.delete;
      onDelete(exerciseId);
      return;
    }
  });
}

/**
 * Render loading state for exercises
 * @returns {string} HTML string
 */
export function renderExercisesLoading() {
  return `
    <div class="exercises-section__loading">
      <div class="exercises-section__spinner"></div>
      <p>Loading exercises...</p>
    </div>
  `;
}

/**
 * Render error state for exercises
 * @param {string} message - Error message
 * @returns {string} HTML string
 */
export function renderExercisesError(message = 'Failed to load exercises') {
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

/**
 * Render search input HTML
 * @returns {string} HTML string
 */
export function renderSearchInput() {
  return `
    <div class="search-input">
      <input
        class="input"
        type="text"
        placeholder="Search"
        data-search-input
      />
      <button class="clear-btn" type="button" data-clear-search aria-label="Clear search">
        <svg width="16" height="16">
          <use href="./img/sprite.svg#icon-close"></use>
        </svg>
      </button>
      <button class="search-btn" type="button" data-search-btn aria-label="Search">
        <svg width="18" height="18">
          <use href="./img/sprite.svg#icon-search"></use>
        </svg>
      </button>
    </div>
  `;
}

/**
 * Initialize search input
 * @param {HTMLElement} container - Container element
 * @param {Function} onSearch - Callback when search is performed
 */
export function initSearchInput(container, onSearch) {
  const searchInput = container.querySelector('[data-search-input]');
  const clearBtn = container.querySelector('[data-clear-search]');
  const searchBtn = container.querySelector('[data-search-btn]');

  if (!searchInput) {
    return;
  }

  let debounceTimer;

  // Handle input with debounce
  searchInput.addEventListener('input', event => {
    const value = event.target.value.trim();

    // Show/hide clear button
    if (clearBtn) {
      clearBtn.classList.toggle('visible', value.length > 0);
    }

    // Debounce search
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      if (onSearch) {
        onSearch(value);
      }
    }, 300);
  });

  // Handle clear button
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      searchInput.value = '';
      clearBtn.classList.remove('visible');
      if (onSearch) {
        onSearch('');
      }
    });
  }

  // Handle search button
  if (searchBtn) {
    searchBtn.addEventListener('click', () => {
      const value = searchInput.value.trim();
      if (onSearch) {
        onSearch(value);
      }
    });
  }

  // Handle Enter key
  searchInput.addEventListener('keydown', event => {
    if (event.key === 'Enter') {
      event.preventDefault();
      const value = searchInput.value.trim();
      if (onSearch) {
        onSearch(value);
      }
    }
  });
}

export default {
  renderExerciseCards,
  initExerciseCards,
  renderExercisesLoading,
  renderExercisesError,
  renderSearchInput,
  initSearchInput,
};
