/**
 * Quote Module - Quote of the day
 */

import { getQuote } from './api.js';

const QUOTE_STORAGE_KEY = 'yourEnergy_quote';
const QUOTE_DATE_KEY = 'yourEnergy_quoteDate';

/**
 * Get today's date string (YYYY-MM-DD)
 * @returns {string}
 */
function getTodayString() {
  return new Date().toISOString().split('T')[0];
}

/**
 * Get quote from localStorage if it's from today
 * @returns {Object|null}
 */
function getCachedQuote() {
  try {
    const cachedDate = localStorage.getItem(QUOTE_DATE_KEY);
    const today = getTodayString();

    if (cachedDate === today) {
      const cachedQuote = localStorage.getItem(QUOTE_STORAGE_KEY);
      return cachedQuote ? JSON.parse(cachedQuote) : null;
    }
  } catch (error) {
    console.error('Error reading cached quote:', error);
  }

  return null;
}

/**
 * Save quote to localStorage
 * @param {Object} quote - Quote object
 */
function cacheQuote(quote) {
  try {
    localStorage.setItem(QUOTE_STORAGE_KEY, JSON.stringify(quote));
    localStorage.setItem(QUOTE_DATE_KEY, getTodayString());
  } catch (error) {
    console.error('Error caching quote:', error);
  }
}

/**
 * Fetch and render quote of the day
 * @param {HTMLElement} container - Container element for the quote
 */
export async function renderQuote(container) {
  if (!container) {
    return;
  }

  // Check cache first
  let quote = getCachedQuote();

  if (!quote) {
    try {
      quote = await getQuote();
      cacheQuote(quote);
    } catch (error) {
      console.error('Error fetching quote:', error);
      // Use fallback quote
      quote = {
        quote: 'The only bad workout is the one that didn\'t happen.',
        author: 'Unknown',
      };
    }
  }

  container.innerHTML = renderQuoteCard(quote);
}

/**
 * Render quote card HTML
 * @param {Object} quote - Quote object
 * @returns {string} HTML string
 */
function renderQuoteCard(quote) {
  return `
    <div class="quote-card">
      <div class="quote-card__icon">
        <svg width="24" height="24">
          <use href="./img/sprite.svg#icon-quote"></use>
        </svg>
      </div>
      <h3 class="quote-card__title">Quote of the day</h3>
      <p class="quote-card__text">${quote.quote}</p>
      <p class="quote-card__author">${quote.author}</p>
    </div>
  `;
}

/**
 * Initialize quote section
 * @param {HTMLElement} container - Container element
 */
export async function initQuote(container) {
  await renderQuote(container);
}

export default {
  renderQuote,
  initQuote,
};
