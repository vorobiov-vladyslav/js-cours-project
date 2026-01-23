/**
 * Subscription Module - Email subscription form logic
 */

import { subscribe } from './api.js';

/**
 * Initialize subscription form
 * @param {HTMLFormElement} form - Form element
 * @param {HTMLElement} messageEl - Message element for feedback
 */
export function initSubscription(form, messageEl) {
  if (!form) {
    return;
  }

  form.addEventListener('submit', async event => {
    event.preventDefault();

    const formData = new FormData(form);
    const email = formData.get('email');

    if (!email || !isValidEmail(email)) {
      showMessage(messageEl, 'Please enter a valid email address', 'error');
      return;
    }

    // Disable form while submitting
    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';
    }

    try {
      await subscribe(email);
      showMessage(
        messageEl,
        'Thank you for subscribing! Check your email for confirmation.',
        'success'
      );
      form.reset();
    } catch (error) {
      console.error('Subscription error:', error);

      // Handle specific error cases
      if (error.message.includes('409')) {
        showMessage(
          messageEl,
          'This email is already subscribed.',
          'error'
        );
      } else {
        showMessage(
          messageEl,
          'Something went wrong. Please try again later.',
          'error'
        );
      }
    } finally {
      // Re-enable form
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Subscribe';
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
 * Show message feedback
 * @param {HTMLElement} messageEl - Message element
 * @param {string} text - Message text
 * @param {string} type - Message type ('success' or 'error')
 */
function showMessage(messageEl, text, type) {
  if (!messageEl) {
    return;
  }

  messageEl.textContent = text;
  messageEl.className = `footer__form-message ${type}`;

  // Auto-hide message after 5 seconds
  setTimeout(() => {
    messageEl.textContent = '';
    messageEl.className = 'footer__form-message';
  }, 5000);
}

export default {
  initSubscription,
};
