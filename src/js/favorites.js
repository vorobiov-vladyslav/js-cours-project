/**
 * Favorites Module - Favorites page logic
 */

import { getExerciseById } from './api.js';
import { getFavorites, removeFavorite } from './storage.js';
import {
  renderExerciseCards,
  initExerciseCards,
  renderExercisesLoading,
} from './exercises.js';
import { renderPagination, initPagination } from './pagination.js';
import { openExerciseModal } from './exercise-modal.js';

const ITEMS_PER_PAGE = 8;

let currentPage = 1;
let allFavorites = [];

/**
 * Initialize favorites page
 * @param {HTMLElement} container - Container element for the exercises
 */
export async function initFavorites(container) {
  if (!container) {
    return;
  }

  await loadFavorites(container);
}

/**
 * Load and render favorites
 * @param {HTMLElement} container - Container element
 */
async function loadFavorites(container) {
  // Show loading state
  container.innerHTML = renderExercisesLoading();

  try {
    // Get favorite IDs
    const favoriteIds = getFavorites();

    if (favoriteIds.length === 0) {
      renderEmptyState(container);
      return;
    }

    // Fetch all favorite exercises
    const exercises = await Promise.all(
      favoriteIds.map(async id => {
        try {
          return await getExerciseById(id);
        } catch (error) {
          console.error(`Failed to fetch exercise ${id}:`, error);
          // Remove from favorites if exercise no longer exists
          removeFavorite(id);
          return null;
        }
      })
    );

    // Filter out null values (exercises that failed to load)
    allFavorites = exercises.filter(Boolean);

    if (allFavorites.length === 0) {
      renderEmptyState(container);
      return;
    }

    // Render current page
    renderFavoritesPage(container);
  } catch (error) {
    console.error('Error loading favorites:', error);
    container.innerHTML = `
      <div class="exercises-section__error">
        <div class="exercises-section__error-icon">
          <svg width="48" height="48">
            <use href="./img/sprite.svg#icon-alert"></use>
          </svg>
        </div>
        <p>Failed to load favorites</p>
        <button class="btn btn-secondary exercises-section__retry" data-retry>
          Try Again
        </button>
      </div>
    `;

    // Add retry handler
    const retryBtn = container.querySelector('[data-retry]');
    if (retryBtn) {
      retryBtn.addEventListener('click', () => loadFavorites(container));
    }
  }
}

/**
 * Render current page of favorites
 * @param {HTMLElement} container - Container element
 */
function renderFavoritesPage(container) {
  const totalPages = Math.ceil(allFavorites.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const pageExercises = allFavorites.slice(startIndex, endIndex);

  container.innerHTML = `
    ${renderExerciseCards(pageExercises, { showDelete: true })}
    <div class="pagination-container">
      ${renderPagination({ currentPage, totalPages })}
    </div>
  `;

  // Initialize card interactions
  initExerciseCards(container, {
    onStart: exerciseId => {
      openExerciseModal(exerciseId);
    },
    onDelete: exerciseId => {
      handleDeleteFavorite(container, exerciseId);
    },
  });

  // Initialize pagination
  initPagination(container, page => {
    currentPage = page;
    renderFavoritesPage(container);
    // Scroll to top of container
    container.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

/**
 * Handle deleting a favorite
 * @param {HTMLElement} container - Container element
 * @param {string} exerciseId - Exercise ID to delete
 */
function handleDeleteFavorite(container, exerciseId) {
  // Remove from storage
  removeFavorite(exerciseId);

  // Remove from local array
  allFavorites = allFavorites.filter(ex => ex._id !== exerciseId);

  // Adjust current page if necessary
  const totalPages = Math.ceil(allFavorites.length / ITEMS_PER_PAGE);
  if (currentPage > totalPages && totalPages > 0) {
    currentPage = totalPages;
  }

  // Re-render
  if (allFavorites.length === 0) {
    renderEmptyState(container);
  } else {
    renderFavoritesPage(container);
  }
}

/**
 * Render empty state
 * @param {HTMLElement} container - Container element
 */
function renderEmptyState(container) {
  container.innerHTML = `
    <div class="favorites-empty">
      <div class="favorites-empty__icon">
        <svg width="64" height="64">
          <use href="./img/sprite.svg#icon-heart-outline"></use>
        </svg>
      </div>
      <h3 class="favorites-empty__title">No favorites yet</h3>
      <p class="favorites-empty__text">
        It appears that you haven't added any exercises to your favorites.
        To get started, browse our exercises and add some to your list.
      </p>
      <a class="favorites-empty__link" href="./index.html">
        Go to exercises
        <svg width="16" height="16">
          <use href="./img/sprite.svg#icon-arrow-right"></use>
        </svg>
      </a>
    </div>
  `;
}

/**
 * Refresh favorites list
 * @param {HTMLElement} container - Container element
 */
export function refreshFavorites(container) {
  currentPage = 1;
  loadFavorites(container);
}

export default {
  initFavorites,
  refreshFavorites,
};
