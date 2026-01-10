/**
 * LocalStorage Service for Your Energy App
 */

const STORAGE_KEYS = {
  FAVORITES: 'your-energy-favorites',
  QUOTE: 'your-energy-quote',
  QUOTE_DATE: 'your-energy-quote-date',
};

/**
 * Get favorites from localStorage
 * @returns {Array} - Array of favorite exercise objects
 */
export function getFavorites() {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.FAVORITES);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error reading favorites from localStorage:', error);
    return [];
  }
}

/**
 * Save favorites to localStorage
 * @param {Array} favorites - Array of favorite exercise objects
 */
export function saveFavorites(favorites) {
  try {
    localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(favorites));
  } catch (error) {
    console.error('Error saving favorites to localStorage:', error);
  }
}

/**
 * Add exercise to favorites
 * @param {Object} exercise - Exercise object to add
 * @returns {boolean} - True if added successfully
 */
export function addToFavorites(exercise) {
  const favorites = getFavorites();
  const exists = favorites.some(fav => fav._id === exercise._id);

  if (!exists) {
    favorites.push(exercise);
    saveFavorites(favorites);
    return true;
  }
  return false;
}

/**
 * Remove exercise from favorites
 * @param {string} exerciseId - ID of exercise to remove
 * @returns {boolean} - True if removed successfully
 */
export function removeFromFavorites(exerciseId) {
  const favorites = getFavorites();
  const index = favorites.findIndex(fav => fav._id === exerciseId);

  if (index !== -1) {
    favorites.splice(index, 1);
    saveFavorites(favorites);
    return true;
  }
  return false;
}

/**
 * Check if exercise is in favorites
 * @param {string} exerciseId - ID of exercise to check
 * @returns {boolean} - True if in favorites
 */
export function isFavorite(exerciseId) {
  const favorites = getFavorites();
  return favorites.some(fav => fav._id === exerciseId);
}

/**
 * Get cached quote from localStorage
 * @returns {Object|null} - Quote object or null if not cached or expired
 */
export function getCachedQuote() {
  try {
    const cachedDate = localStorage.getItem(STORAGE_KEYS.QUOTE_DATE);
    const today = new Date().toDateString();

    // Check if quote is from today
    if (cachedDate !== today) {
      return null;
    }

    const quoteData = localStorage.getItem(STORAGE_KEYS.QUOTE);
    return quoteData ? JSON.parse(quoteData) : null;
  } catch (error) {
    console.error('Error reading quote from localStorage:', error);
    return null;
  }
}

/**
 * Save quote to localStorage with current date
 * @param {Object} quote - Quote object { author, quote }
 */
export function saveQuoteToCache(quote) {
  try {
    const today = new Date().toDateString();
    localStorage.setItem(STORAGE_KEYS.QUOTE, JSON.stringify(quote));
    localStorage.setItem(STORAGE_KEYS.QUOTE_DATE, today);
  } catch (error) {
    console.error('Error saving quote to localStorage:', error);
  }
}
