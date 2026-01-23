/**
 * Exercise Modal Module - Exercise details modal logic
 */

import { getExerciseById } from './api.js';
import { isFavorite, toggleFavorite } from './storage.js';
import { openModal, closeModal } from './modal.js';
import { openRatingModal } from './rating.js';

let currentExercise = null;

/**
 * Initialize exercise modal
 */
export function initExerciseModal() {
  const favoriteBtn = document.getElementById('exercise-favorite-btn');
  const ratingBtn = document.getElementById('exercise-rating-btn');

  if (favoriteBtn) {
    favoriteBtn.addEventListener('click', handleFavoriteClick);
  }

  if (ratingBtn) {
    ratingBtn.addEventListener('click', handleRatingClick);
  }
}

/**
 * Open exercise modal with data
 * @param {string} exerciseId - Exercise ID
 */
export async function openExerciseModal(exerciseId) {
  try {
    // Fetch exercise data
    const exercise = await getExerciseById(exerciseId);
    currentExercise = exercise;

    // Populate modal
    populateModal(exercise);

    // Open modal
    openModal('exercise-modal');
  } catch (error) {
    console.error('Error opening exercise modal:', error);
    alert('Failed to load exercise details. Please try again.');
  }
}

/**
 * Populate modal with exercise data
 * @param {Object} exercise - Exercise object
 */
function populateModal(exercise) {
  const {
    _id,
    name,
    rating,
    target,
    bodyPart,
    equipment,
    popularity,
    burnedCalories,
    time,
    description,
    gifUrl,
  } = exercise;

  // Image
  const imageEl = document.getElementById('exercise-modal-image');
  if (imageEl) {
    imageEl.src = gifUrl || '';
    imageEl.alt = name || 'Exercise';
  }

  // Title
  const titleEl = document.getElementById('exercise-modal-title');
  if (titleEl) {
    titleEl.textContent = capitalizeFirst(name);
  }

  // Rating
  const ratingEl = document.getElementById('exercise-modal-rating');
  if (ratingEl) {
    ratingEl.textContent = rating ? rating.toFixed(1) : '0.0';
  }

  // Badges
  const badgesEl = document.getElementById('exercise-modal-badges');
  if (badgesEl) {
    badgesEl.innerHTML = renderBadges({
      target,
      bodyPart,
      equipment,
      popularity,
      burnedCalories,
      time,
    });
  }

  // Description
  const descriptionEl = document.getElementById('exercise-modal-description');
  if (descriptionEl) {
    descriptionEl.textContent = description || '';
  }

  // Favorite button
  updateFavoriteButton(_id);
}

/**
 * Render badges HTML
 * @param {Object} data - Badge data
 * @returns {string} HTML string
 */
function renderBadges({ target, bodyPart, equipment, popularity, burnedCalories, time }) {
  const badges = [
    { label: 'Target', value: target },
    { label: 'Body Part', value: bodyPart },
    { label: 'Equipment', value: equipment },
    { label: 'Popular', value: popularity },
    { label: 'Burned Calories', value: burnedCalories || (time ? time * 3 : null) },
    { label: 'Time', value: time ? `${time} min` : null },
  ];

  return badges
    .filter(badge => badge.value)
    .map(
      badge => `
      <div class="exercise-modal__badge">
        <span class="exercise-modal__badge-label">${badge.label}</span>
        <span class="exercise-modal__badge-value">${capitalizeFirst(String(badge.value))}</span>
      </div>
    `
    )
    .join('');
}

/**
 * Update favorite button state
 * @param {string} exerciseId - Exercise ID
 */
function updateFavoriteButton(exerciseId) {
  const favoriteBtn = document.getElementById('exercise-favorite-btn');

  if (!favoriteBtn) {
    return;
  }

  const isFav = isFavorite(exerciseId);

  favoriteBtn.innerHTML = isFav
    ? `Remove from favorites <svg width="18" height="18"><use href="./img/sprite.svg#icon-heart"></use></svg>`
    : `Add to favorites <svg width="18" height="18"><use href="./img/sprite.svg#icon-heart-outline"></use></svg>`;

  favoriteBtn.classList.toggle('btn-secondary', isFav);
  favoriteBtn.classList.toggle('btn-primary', !isFav);
}

/**
 * Handle favorite button click
 */
function handleFavoriteClick() {
  if (!currentExercise) {
    return;
  }

  const { _id } = currentExercise;
  toggleFavorite(_id);
  updateFavoriteButton(_id);

  // Dispatch custom event for other parts of the app to react
  window.dispatchEvent(
    new CustomEvent('favoriteChanged', {
      detail: { exerciseId: _id, isFavorite: isFavorite(_id) },
    })
  );
}

/**
 * Handle rating button click
 */
function handleRatingClick() {
  if (!currentExercise) {
    return;
  }

  // Close exercise modal
  closeModal('exercise-modal');

  // Open rating modal
  openRatingModal(currentExercise._id);
}

/**
 * Capitalize first letter
 * @param {string} str - String to capitalize
 * @returns {string}
 */
function capitalizeFirst(str) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

/**
 * Get current exercise
 * @returns {Object|null}
 */
export function getCurrentExercise() {
  return currentExercise;
}

export default {
  initExerciseModal,
  openExerciseModal,
  getCurrentExercise,
};
