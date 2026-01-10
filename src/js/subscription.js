/**
 * Subscription Form Component
 */

import { subscribe } from './api.js';
import { showSuccess, showError } from './notification.js';

// Email validation regex as per requirements
const EMAIL_REGEX = /^\w+(\.\w+)?@[a-zA-Z_]+?\.[a-zA-Z]{2,3}$/;

/**
 * Initialize subscription form
 */
export function initSubscriptionForm() {
  const form = document.getElementById('subscribe-form');

  if (!form) {
    return;
  }

  form.addEventListener('submit', handleSubmit);
}

/**
 * Handle form submission
 * @param {Event} event - Submit event
 */
async function handleSubmit(event) {
  event.preventDefault();

  const form = event.target;
  const emailInput = form.querySelector('input[name="email"]');
  const submitBtn = form.querySelector('button[type="submit"]');

  if (!emailInput || !submitBtn) {
    return;
  }

  const email = emailInput.value.trim();

  // Validate email
  if (!email) {
    showError('Please enter your email address.');
    emailInput.focus();
    return;
  }

  if (!EMAIL_REGEX.test(email)) {
    showError('Please enter a valid email address.');
    emailInput.focus();
    return;
  }

  // Disable form while submitting
  const originalBtnText = submitBtn.textContent;
  submitBtn.disabled = true;
  submitBtn.textContent = 'Sending...';
  emailInput.disabled = true;

  try {
    await subscribe(email);
    showSuccess('You have successfully subscribed to our newsletter!');
    form.reset();
  } catch (error) {
    console.error('Subscription error:', error);

    // Show combined error message (own text + server message if available)
    let errorMessage = 'Failed to subscribe.';
    if (error.data?.message) {
      errorMessage += ` ${error.data.message}`;
    } else if (error.isNetworkError) {
      errorMessage = 'Network error. Please check your connection and try again.';
    }

    showError(errorMessage);
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = originalBtnText;
    emailInput.disabled = false;
  }
}
