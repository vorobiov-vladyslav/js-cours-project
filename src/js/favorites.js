/**
 * Favorites Page Entry Point
 */

import { initMobileMenu } from './mobile-menu.js';
import { initQuote } from './quote.js';
import { initModals, openExerciseModal } from './modal.js';
import { initSubscriptionForm } from './subscription.js';
import { getFavorites, removeFromFavorites } from './storage.js';
import { renderPagination, hidePagination } from './pagination.js';
import { showSuccess } from './notification.js';

const ITEMS_PER_PAGE = 8;
let currentPage = 1;

/**
 * Initialize favorites page
 */
function initFavoritesPage() {
  // Mobile menu
  initMobileMenu();

  // Subscription form
  initSubscriptionForm();

  // Quote of the day
  initQuote();

  // Modals
  initModals();

  // Load favorites
  loadFavorites();
}

/**
 * Load and render favorites
 */
function loadFavorites() {
  const favoritesList = document.getElementById('favorites-list');
  const emptyState = document.getElementById('favorites-empty');
  const paginationContainer = document.getElementById('pagination');

  if (!favoritesList) return;

  const allFavorites = getFavorites();
  const totalPages = Math.ceil(allFavorites.length / ITEMS_PER_PAGE);

  // Adjust current page if needed
  if (currentPage > totalPages && totalPages > 0) {
    currentPage = totalPages;
  }

  // Get items for current page
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const pageFavorites = allFavorites.slice(startIndex, endIndex);

  // Show empty state if no favorites
  if (allFavorites.length === 0) {
    favoritesList.innerHTML = '';
    if (emptyState) emptyState.hidden = false;
    hidePagination(paginationContainer);
    return;
  }

  if (emptyState) emptyState.hidden = true;

  // Render favorites
  favoritesList.innerHTML = pageFavorites
    .map(exercise => createFavoriteCard(exercise))
    .join('');

  // Add event handlers
  favoritesList.querySelectorAll('.exercise-card').forEach(card => {
    // Start button opens modal
    const startBtn = card.querySelector('.exercise-card__start');
    if (startBtn) {
      startBtn.addEventListener('click', () => {
        const exerciseId = card.dataset.id;
        openExerciseModal(exerciseId);
      });
    }

    // Delete button removes from favorites
    const deleteBtn = card.querySelector('.exercise-card__delete');
    if (deleteBtn) {
      deleteBtn.addEventListener('click', () => {
        const exerciseId = card.dataset.id;
        removeFromFavorites(exerciseId);
        showSuccess('Removed from favorites.');
        loadFavorites(); // Reload list
      });
    }
  });

  // Render pagination
  renderPagination({
    container: paginationContainer,
    currentPage,
    totalPages,
    onPageChange: page => {
      currentPage = page;
      loadFavorites();
    },
  });
}

/**
 * Create favorite card HTML
 * @param {Object} exercise - Exercise data
 * @returns {string} - HTML string
 */
function createFavoriteCard(exercise) {
  return `
    <li class="favorites__item">
      <article class="exercise-card exercise-card--favorite" data-id="${exercise._id}">
        <div class="exercise-card__header">
          <span class="exercise-card__badge">Workout</span>
          <button class="exercise-card__delete" type="button" aria-label="Remove from favorites">
            <svg class="exercise-card__delete-icon" width="20" height="20">
              <use href="./img/icons.svg#icon-trash"></use>
            </svg>
          </button>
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

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', initFavoritesPage);

// Re-export modal open function for use in modal.js
export { openExerciseModal };
