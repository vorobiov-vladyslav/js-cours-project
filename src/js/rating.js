/**
 * Rating Module - Rating modal logic
 */

import { rateExercise } from './api.js';
import { openModal, closeModal } from './modal.js';

let currentRating = 0;
let currentExerciseId = null;

/**
 * Initialize rating modal
 */
export function initRatingModal() {
  const ratingStars = document.getElementById('rating-stars');
  const ratingForm = document.getElementById('rating-form');

  if (ratingStars) {
    initStarRating(ratingStars);
  }

  if (ratingForm) {
    initRatingForm(ratingForm);
  }
}

/**
 * Initialize star rating interaction
 * @param {HTMLElement} container - Stars container
 */
function initStarRating(container) {
  const stars = container.querySelectorAll('.rating-modal__star');

  stars.forEach(star => {
    star.addEventListener('click', () => {
      const rating = parseInt(star.dataset.rating, 10);
      setRating(rating);
    });

    star.addEventListener('mouseenter', () => {
      const rating = parseInt(star.dataset.rating, 10);
      highlightStars(container, rating);
    });

    star.addEventListener('mouseleave', () => {
      highlightStars(container, currentRating);
    });
  });
}

/**
 * Set the current rating
 * @param {number} rating - Rating value (1-5)
 */
function setRating(rating) {
  currentRating = rating;

  const ratingValue = document.getElementById('rating-value');
  if (ratingValue) {
    ratingValue.value = rating;
  }

  const container = document.getElementById('rating-stars');
  if (container) {
    highlightStars(container, rating);
  }
}

/**
 * Highlight stars up to a certain rating
 * @param {HTMLElement} container - Stars container
 * @param {number} rating - Rating to highlight
 */
function highlightStars(container, rating) {
  const stars = container.querySelectorAll('.rating-modal__star');

  stars.forEach(star => {
    const starRating = parseInt(star.dataset.rating, 10);
    star.classList.toggle('active', starRating <= rating);
  });
}

/**
 * Initialize rating form submission
 * @param {HTMLFormElement} form - Form element
 */
function initRatingForm(form) {
  form.addEventListener('submit', async event => {
    event.preventDefault();

    const formData = new FormData(form);
    const rate = parseInt(formData.get('rate'), 10);
    const email = formData.get('email');
    const review = formData.get('review');
    const exerciseId = formData.get('exerciseId') || currentExerciseId;

    // Validate
    if (!rate || rate < 1 || rate > 5) {
      alert('Please select a rating');
      return;
    }

    if (!email || !isValidEmail(email)) {
      alert('Please enter a valid email address');
      return;
    }

    if (!review || review.trim().length < 5) {
      alert('Please enter a comment (at least 5 characters)');
      return;
    }

    // Disable form
    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';
    }

    try {
      await rateExercise(exerciseId, {
        rate,
        email,
        review: review.trim(),
      });

      // Success
      alert('Thank you for your rating!');
      closeModal('rating-modal');
      resetRatingForm();
    } catch (error) {
      console.error('Rating error:', error);

      if (error.message.includes('409')) {
        alert('You have already rated this exercise.');
      } else if (error.message.includes('400')) {
        alert('Invalid rating data. Please check your input.');
      } else {
        alert('Something went wrong. Please try again later.');
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send';
      }
    }
  });
}

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean}
 */
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Open rating modal for a specific exercise
 * @param {string} exerciseId - Exercise ID
 */
export function openRatingModal(exerciseId) {
  currentExerciseId = exerciseId;

  const exerciseIdInput = document.getElementById('rating-exercise-id');
  if (exerciseIdInput) {
    exerciseIdInput.value = exerciseId;
  }

  resetRatingForm();
  openModal('rating-modal');
}

/**
 * Reset rating form
 */
function resetRatingForm() {
  currentRating = 0;

  const form = document.getElementById('rating-form');
  if (form) {
    form.reset();
  }

  const ratingValue = document.getElementById('rating-value');
  if (ratingValue) {
    ratingValue.value = '0';
  }

  const container = document.getElementById('rating-stars');
  if (container) {
    highlightStars(container, 0);
  }
}

export default {
  initRatingModal,
  openRatingModal,
};
