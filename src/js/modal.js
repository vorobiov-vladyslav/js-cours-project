/**
 * Modal Components - Exercise Modal and Rating Modal
 */

import { getExerciseById, submitRating } from './api.js';
import { addToFavorites, removeFromFavorites, isFavorite } from './storage.js';
import { showSuccess, showError } from './notification.js';

// Email validation regex
const EMAIL_REGEX = /^\w+(\.\w+)?@[a-zA-Z_]+?\.[a-zA-Z]{2,3}$/;

let currentExercise = null;
let currentRating = 0;

// Store event listener references for cleanup
let escKeyHandler = null;
let exerciseBackdropHandler = null;
let ratingBackdropHandler = null;

/**
 * Initialize modals
 */
export function initModals() {
  // Close buttons
  document.querySelectorAll('[data-modal-close]').forEach(btn => {
    btn.addEventListener('click', () => {
      const backdrop = btn.closest('.modal-backdrop');
      if (backdrop) {
        closeModal(backdrop);
      }
    });
  });

  // Rating button in exercise modal
  const ratingBtn = document.getElementById('exercise-modal-rating-btn');
  if (ratingBtn) {
    ratingBtn.addEventListener('click', () => {
      closeModal(document.getElementById('exercise-modal-backdrop'));
      openRatingModal(currentExercise?._id);
    });
  }

  // Favorite button in exercise modal
  const favoriteBtn = document.getElementById('exercise-modal-favorite');
  if (favoriteBtn) {
    favoriteBtn.addEventListener('click', handleFavoriteClick);
  }

  // Rating form
  const ratingForm = document.getElementById('rating-form');
  if (ratingForm) {
    ratingForm.addEventListener('submit', handleRatingSubmit);
  }

  // Rating stars
  initRatingStars();
}

/**
 * Open exercise modal
 * @param {string} exerciseId - Exercise ID
 */
export async function openExerciseModal(exerciseId) {
  const backdrop = document.getElementById('exercise-modal-backdrop');
  const modal = document.getElementById('exercise-modal');

  if (!backdrop || !modal) {
    return;
  }

  // Show modal with loading state
  backdrop.hidden = false;
  backdrop.classList.add('is-open');
  document.body.style.overflow = 'hidden';

  try {
    const exercise = await getExerciseById(exerciseId);
    currentExercise = exercise;

    // Populate modal
    document.getElementById('exercise-modal-gif').src = exercise.gifUrl;
    document.getElementById('exercise-modal-gif').alt = exercise.name;
    document.getElementById('exercise-modal-title').textContent = exercise.name;
    document.getElementById('exercise-modal-rating').textContent = exercise.rating?.toFixed(1) || '0.0';
    document.getElementById('exercise-modal-target').textContent = exercise.target;
    document.getElementById('exercise-modal-bodypart').textContent = exercise.bodyPart;
    document.getElementById('exercise-modal-equipment').textContent = exercise.equipment;
    document.getElementById('exercise-modal-popular').textContent = exercise.popularity;
    document.getElementById('exercise-modal-calories').textContent = `${exercise.burnedCalories}/${exercise.time} min`;
    document.getElementById('exercise-modal-description').textContent = exercise.description;

    // Update stars
    renderStars(
      document.getElementById('exercise-modal-stars'),
      exercise.rating || 0
    );

    // Update favorite button
    updateFavoriteButton(exercise._id);

    // Add event listeners
    setupModalEventListeners(backdrop, 'exercise');
  } catch (error) {
    console.error('Error loading exercise:', error);
    showError('Failed to load exercise details. Please try again.');
    closeModal(backdrop);
  }
}

/**
 * Open rating modal
 * @param {string} exerciseId - Exercise ID
 */
export function openRatingModal(exerciseId) {
  const backdrop = document.getElementById('rating-modal-backdrop');

  if (!backdrop) {
    return;
  }

  currentRating = 0;

  // Reset form
  const form = document.getElementById('rating-form');
  if (form) form.reset();

  // Set exercise ID
  const exerciseIdInput = document.getElementById('rating-exercise-id');
  if (exerciseIdInput) exerciseIdInput.value = exerciseId;

  // Reset rating value and stars
  const rateValueInput = document.getElementById('rating-rate-value');
  if (rateValueInput) rateValueInput.value = '0';

  const ratingValue = document.getElementById('rating-modal-value');
  if (ratingValue) ratingValue.textContent = '0.0';

  // Reset star buttons
  document.querySelectorAll('#rating-modal-stars .rating-modal__star').forEach(star => {
    star.classList.remove('is-active');
    star.querySelector('use').setAttribute('href', './img/icons.svg#icon-star-empty');
  });

  // Show modal
  backdrop.hidden = false;
  backdrop.classList.add('is-open');
  document.body.style.overflow = 'hidden';

  // Add event listeners
  setupModalEventListeners(backdrop, 'rating');
}

/**
 * Close modal
 * @param {HTMLElement} backdrop - Modal backdrop element
 */
export function closeModal(backdrop) {
  if (!backdrop) {
    return;
  }

  backdrop.hidden = true;
  backdrop.classList.remove('is-open');
  document.body.style.overflow = '';

  // Cleanup event listeners
  if (escKeyHandler) {
    document.removeEventListener('keydown', escKeyHandler);
    escKeyHandler = null;
  }

  if (exerciseBackdropHandler) {
    const exerciseBackdrop = document.getElementById('exercise-modal-backdrop');
    if (exerciseBackdrop) {
      exerciseBackdrop.removeEventListener('click', exerciseBackdropHandler);
    }
    exerciseBackdropHandler = null;
  }

  if (ratingBackdropHandler) {
    const ratingBackdrop = document.getElementById('rating-modal-backdrop');
    if (ratingBackdrop) {
      ratingBackdrop.removeEventListener('click', ratingBackdropHandler);
    }
    ratingBackdropHandler = null;
  }
}

/**
 * Setup modal event listeners
 * @param {HTMLElement} backdrop - Modal backdrop
 * @param {string} type - Modal type ('exercise' | 'rating')
 */
function setupModalEventListeners(backdrop, type) {
  // ESC key handler
  escKeyHandler = event => {
    if (event.key === 'Escape') {
      closeModal(backdrop);
    }
  };
  document.addEventListener('keydown', escKeyHandler);

  // Backdrop click handler
  const backdropHandler = event => {
    if (event.target === backdrop) {
      closeModal(backdrop);
    }
  };

  if (type === 'exercise') {
    exerciseBackdropHandler = backdropHandler;
    backdrop.addEventListener('click', exerciseBackdropHandler);
  } else {
    ratingBackdropHandler = backdropHandler;
    backdrop.addEventListener('click', ratingBackdropHandler);
  }
}

/**
 * Initialize rating stars in rating modal
 */
function initRatingStars() {
  const starsContainer = document.getElementById('rating-modal-stars');
  if (!starsContainer) return;

  starsContainer.addEventListener('click', event => {
    const star = event.target.closest('.rating-modal__star');
    if (!star) return;

    const rating = parseInt(star.dataset.rating, 10);
    currentRating = rating;

    // Update hidden input
    const rateInput = document.getElementById('rating-rate-value');
    if (rateInput) rateInput.value = String(rating);

    // Update display value
    const ratingValue = document.getElementById('rating-modal-value');
    if (ratingValue) ratingValue.textContent = rating.toFixed(1);

    // Update star visuals
    starsContainer.querySelectorAll('.rating-modal__star').forEach(s => {
      const starRating = parseInt(s.dataset.rating, 10);
      const use = s.querySelector('use');
      if (starRating <= rating) {
        s.classList.add('is-active');
        use.setAttribute('href', './img/icons.svg#icon-star-filled');
      } else {
        s.classList.remove('is-active');
        use.setAttribute('href', './img/icons.svg#icon-star-empty');
      }
    });
  });
}

/**
 * Handle rating form submission
 * @param {Event} event - Submit event
 */
async function handleRatingSubmit(event) {
  event.preventDefault();

  const form = event.target;
  const submitBtn = form.querySelector('.rating-modal__submit');
  const exerciseId = document.getElementById('rating-exercise-id')?.value;
  const email = form.querySelector('input[name="email"]')?.value.trim();
  const review = form.querySelector('textarea[name="review"]')?.value.trim();
  const rate = parseInt(document.getElementById('rating-rate-value')?.value || '0', 10);

  // Validation
  if (!rate || rate < 1 || rate > 5) {
    showError('Please select a rating (1-5 stars).');
    return;
  }

  if (!email) {
    showError('Please enter your email address.');
    return;
  }

  if (!EMAIL_REGEX.test(email)) {
    showError('Please enter a valid email address.');
    return;
  }

  if (!review) {
    showError('Please enter your comment.');
    return;
  }

  // Disable form
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';
  }

  try {
    await submitRating(exerciseId, { rate, email, review });
    showSuccess('Thank you! Your rating has been submitted.');
    closeModal(document.getElementById('rating-modal-backdrop'));
  } catch (error) {
    console.error('Error submitting rating:', error);
    let errorMessage = 'Failed to submit rating.';
    if (error.data?.message) {
      errorMessage += ` ${error.data.message}`;
    }
    showError(errorMessage);
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Send';
    }
  }
}

/**
 * Handle favorite button click
 */
function handleFavoriteClick() {
  if (!currentExercise) return;

  const isFav = isFavorite(currentExercise._id);

  if (isFav) {
    removeFromFavorites(currentExercise._id);
    showSuccess('Removed from favorites.');
  } else {
    addToFavorites(currentExercise);
    showSuccess('Added to favorites!');
  }

  updateFavoriteButton(currentExercise._id);
}

/**
 * Update favorite button state
 * @param {string} exerciseId - Exercise ID
 */
function updateFavoriteButton(exerciseId) {
  const btn = document.getElementById('exercise-modal-favorite');
  if (!btn) return;

  const isFav = isFavorite(exerciseId);

  if (isFav) {
    btn.innerHTML = `
      Remove from favorites
      <svg class="exercise-modal__btn-icon" width="20" height="20">
        <use href="./img/icons.svg#icon-heart-filled"></use>
      </svg>
    `;
    btn.classList.add('is-active');
  } else {
    btn.innerHTML = `
      Add to favorites
      <svg class="exercise-modal__btn-icon" width="20" height="20">
        <use href="./img/icons.svg#icon-heart"></use>
      </svg>
    `;
    btn.classList.remove('is-active');
  }
}

/**
 * Render stars for rating display
 * @param {HTMLElement} container - Stars container
 * @param {number} rating - Rating value (0-5)
 */
function renderStars(container, rating) {
  if (!container) return;

  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  let html = '';

  // Full stars
  for (let i = 0; i < fullStars; i++) {
    html += `
      <svg class="exercise-modal__star" width="14" height="14">
        <use href="./img/icons.svg#icon-star-filled"></use>
      </svg>
    `;
  }

  // Half star (we'll just use empty for simplicity)
  if (hasHalfStar) {
    html += `
      <svg class="exercise-modal__star" width="14" height="14">
        <use href="./img/icons.svg#icon-star-filled"></use>
      </svg>
    `;
  }

  // Empty stars
  for (let i = 0; i < emptyStars; i++) {
    html += `
      <svg class="exercise-modal__star" width="14" height="14">
        <use href="./img/icons.svg#icon-star-empty"></use>
      </svg>
    `;
  }

  container.innerHTML = html;
}
