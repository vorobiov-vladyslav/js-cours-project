/**
 * Main Entry Point for Home Page
 */

import { initMobileMenu } from './js/mobile-menu.js';
import { initCategories, showCategories } from './js/categories.js';
import { initExercises, showExercisesForCategory } from './js/exercises.js';
import { initQuote } from './js/quote.js';
import { initModals } from './js/modal.js';
import { initSubscriptionForm } from './js/subscription.js';

// Initialize all components when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu
  initMobileMenu();

  // Subscription form
  initSubscriptionForm();

  // Quote of the day
  initQuote();

  // Modals
  initModals();

  // Exercises component with back button callback
  initExercises(() => {
    showCategories();
  });

  // Categories with callback for category selection
  initCategories((categoryName, filterType) => {
    showExercisesForCategory(categoryName, filterType);
  });
});
