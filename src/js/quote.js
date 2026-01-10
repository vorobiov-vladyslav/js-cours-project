/**
 * Quote Block Component
 */

import { getQuote } from './api.js';
import { getCachedQuote, saveQuoteToCache } from './storage.js';

/**
 * Initialize quote block
 */
export async function initQuote() {
  const quoteText = document.getElementById('quote-text');
  const quoteAuthor = document.getElementById('quote-author');

  if (!quoteText || !quoteAuthor) {
    return;
  }

  try {
    // Check for cached quote first
    let quote = getCachedQuote();

    if (!quote) {
      // Fetch from API if not cached or expired
      quote = await getQuote();
      saveQuoteToCache(quote);
    }

    // Update DOM
    quoteText.textContent = quote.quote;
    quoteAuthor.textContent = quote.author;
  } catch (error) {
    console.error('Error loading quote:', error);
    // Show fallback quote
    quoteText.textContent = 'The only bad workout is the one that didn\'t happen.';
    quoteAuthor.textContent = 'Unknown';
  }
}
