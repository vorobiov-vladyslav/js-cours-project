/**
 * YourEnergy - Main JavaScript Entry Point
 */

import './css/styles.css';

// Import modules
import { initMenu } from './js/menu.js';
import { initModals } from './js/modal.js';
import { initExerciseModal } from './js/exercise-modal.js';
import { initRatingModal } from './js/rating.js';
import { initSubscription } from './js/subscription.js';
import { initQuote } from './js/quote.js';
import { getFilters, getExercises } from './js/api.js';
import {
  renderCategoryCards,
  initCategoryCards,
  renderCategoriesLoading,
} from './js/categories.js';
import {
  renderExerciseCards,
  initExerciseCards,
  renderExercisesLoading,
  renderSearchInput,
  initSearchInput,
} from './js/exercises.js';
import { renderFilterTabs, initFilterTabs } from './js/filters.js';
import { renderPagination, initPagination } from './js/pagination.js';
import { openExerciseModal } from './js/exercise-modal.js';
import { initFavorites } from './js/favorites.js';

// State
let currentFilter = 'Muscles';
let currentCategory = null;
let currentPage = 1;
let searchKeyword = '';

// DOM Elements
const exercisesContainer = document.getElementById('exercises-content');
const favoritesContainer = document.getElementById('favorites-content');
const quoteContainer = document.getElementById('quote-container');

/**
 * Initialize the application
 */
async function init() {
  // Initialize common components
  initMenu();
  initModals();
  initExerciseModal();
  initRatingModal();

  // Initialize subscription form
  const subscriptionForm = document.getElementById('subscription-form');
  const subscriptionMessage = document.getElementById('subscription-message');
  initSubscription(subscriptionForm, subscriptionMessage);

  // Initialize quote of the day
  if (quoteContainer) {
    await initQuote(quoteContainer);
  }

  // Initialize page-specific content
  if (exercisesContainer) {
    await initHomePage();
  }

  if (favoritesContainer) {
    await initFavorites(favoritesContainer);
  }
}

/**
 * Initialize home page (exercises section)
 */
async function initHomePage() {
  // Render filter tabs and initial categories
  renderExercisesSection();

  // Load initial categories
  await loadCategories();
}

/**
 * Render exercises section structure
 */
function renderExercisesSection() {
  const headerEl = document.querySelector('.exercises-section__header');

  if (headerEl) {
    headerEl.innerHTML = `
      <div class="exercises-section__title-row">
        ${currentCategory ? renderBreadcrumb() : `<h2 class="exercises-section__title">Exercises</h2>`}
      </div>
      ${currentCategory ? renderSearchInput() : renderFilterTabs(currentFilter)}
    `;

    // Initialize filter tabs or search
    if (currentCategory) {
      initSearchInput(headerEl, handleSearch);
    } else {
      initFilterTabs(headerEl, handleFilterChange);
    }
  }
}

/**
 * Render breadcrumb for exercises view
 */
function renderBreadcrumb() {
  return `
    <div class="exercises-section__breadcrumb">
      <a href="#" class="exercises-section__breadcrumb-link" data-back-to-categories>Exercises</a>
      <span class="exercises-section__breadcrumb-separator">/</span>
      <span class="exercises-section__breadcrumb-current">${currentCategory.name}</span>
    </div>
  `;
}

/**
 * Handle filter change
 */
async function handleFilterChange(filter) {
  currentFilter = filter;
  currentPage = 1;
  await loadCategories();
}

/**
 * Handle category click
 */
async function handleCategoryClick(category) {
  currentCategory = category;
  currentPage = 1;
  searchKeyword = '';

  // Update header with breadcrumb and search
  renderExercisesSection();

  // Add back button handler
  const backBtn = document.querySelector('[data-back-to-categories]');
  if (backBtn) {
    backBtn.addEventListener('click', event => {
      event.preventDefault();
      handleBackToCategories();
    });
  }

  // Load exercises
  await loadExercises();
}

/**
 * Handle back to categories
 */
async function handleBackToCategories() {
  currentCategory = null;
  currentPage = 1;
  searchKeyword = '';

  // Update header with filter tabs
  renderExercisesSection();

  // Load categories
  await loadCategories();
}

/**
 * Handle search
 */
async function handleSearch(keyword) {
  searchKeyword = keyword;
  currentPage = 1;
  await loadExercises();
}

/**
 * Load categories from API
 */
async function loadCategories() {
  if (!exercisesContainer) return;

  // Show loading
  exercisesContainer.innerHTML = renderCategoriesLoading();

  try {
    const response = await getFilters(currentFilter, currentPage, 12);
    const { results, totalPages } = response;

    // Render categories
    exercisesContainer.innerHTML = `
      ${renderCategoryCards(results)}
      <div class="pagination-container">
        ${renderPagination({ currentPage, totalPages })}
      </div>
    `;

    // Initialize interactions
    initCategoryCards(exercisesContainer, handleCategoryClick);
    initPagination(exercisesContainer, handleCategoryPageChange);
  } catch (error) {
    console.error('Error loading categories:', error);
    exercisesContainer.innerHTML = `
      <div class="exercises-section__error">
        <div class="exercises-section__error-icon">
          <svg width="48" height="48">
            <use href="./img/sprite.svg#icon-alert"></use>
          </svg>
        </div>
        <p>Failed to load categories</p>
        <button class="btn btn-secondary exercises-section__retry" data-retry>
          Try Again
        </button>
      </div>
    `;

    const retryBtn = exercisesContainer.querySelector('[data-retry]');
    if (retryBtn) {
      retryBtn.addEventListener('click', () => loadCategories());
    }
  }
}

/**
 * Handle category pagination
 */
async function handleCategoryPageChange(page) {
  currentPage = page;
  await loadCategories();
  exercisesContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/**
 * Load exercises from API
 */
async function loadExercises() {
  if (!exercisesContainer || !currentCategory) return;

  // Show loading
  exercisesContainer.innerHTML = renderExercisesLoading();

  try {
    // Build query params based on filter type
    const params = {
      page: currentPage,
      limit: 10,
    };

    // Map filter type to API parameter
    const filterMap = {
      'Muscles': 'muscles',
      'Body parts': 'bodypart',
      'Equipment': 'equipment',
    };

    const paramKey = filterMap[currentCategory.filter];
    if (paramKey) {
      params[paramKey] = currentCategory.name;
    }

    // Add search keyword if present
    if (searchKeyword) {
      params.keyword = searchKeyword;
    }

    const response = await getExercises(params);
    const { results, totalPages } = response;

    // Render exercises
    exercisesContainer.innerHTML = `
      ${renderExerciseCards(results)}
      <div class="pagination-container">
        ${renderPagination({ currentPage, totalPages })}
      </div>
    `;

    // Initialize interactions
    initExerciseCards(exercisesContainer, {
      onStart: exerciseId => {
        openExerciseModal(exerciseId);
      },
    });
    initPagination(exercisesContainer, handleExercisePageChange);
  } catch (error) {
    console.error('Error loading exercises:', error);
    exercisesContainer.innerHTML = `
      <div class="exercises-section__error">
        <div class="exercises-section__error-icon">
          <svg width="48" height="48">
            <use href="./img/sprite.svg#icon-alert"></use>
          </svg>
        </div>
        <p>Failed to load exercises</p>
        <button class="btn btn-secondary exercises-section__retry" data-retry>
          Try Again
        </button>
      </div>
    `;

    const retryBtn = exercisesContainer.querySelector('[data-retry]');
    if (retryBtn) {
      retryBtn.addEventListener('click', () => loadExercises());
    }
  }
}

/**
 * Handle exercise pagination
 */
async function handleExercisePageChange(page) {
  currentPage = page;
  await loadExercises();
  exercisesContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', init);
