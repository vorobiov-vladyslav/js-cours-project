/**
 * Storage Module - LocalStorage helpers for favorites
 */

const FAVORITES_KEY = 'yourEnergy_favorites';

/**
 * Get all favorite exercise IDs from localStorage
 * @returns {string[]} Array of exercise IDs
 */
export function getFavorites() {
  try {
    const favorites = localStorage.getItem(FAVORITES_KEY);
    return favorites ? JSON.parse(favorites) : [];
  } catch (error) {
    console.error('Error reading favorites from localStorage:', error);
    return [];
  }
}

/**
 * Add an exercise ID to favorites
 * @param {string} exerciseId - Exercise ID to add
 * @returns {boolean} Success status
 */
export function addFavorite(exerciseId) {
  try {
    const favorites = getFavorites();

    if (!favorites.includes(exerciseId)) {
      favorites.push(exerciseId);
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    }

    return true;
  } catch (error) {
    console.error('Error adding favorite:', error);
    return false;
  }
}

/**
 * Remove an exercise ID from favorites
 * @param {string} exerciseId - Exercise ID to remove
 * @returns {boolean} Success status
 */
export function removeFavorite(exerciseId) {
  try {
    const favorites = getFavorites();
    const filteredFavorites = favorites.filter(id => id !== exerciseId);
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(filteredFavorites));
    return true;
  } catch (error) {
    console.error('Error removing favorite:', error);
    return false;
  }
}

/**
 * Check if an exercise is in favorites
 * @param {string} exerciseId - Exercise ID to check
 * @returns {boolean} Whether the exercise is favorited
 */
export function isFavorite(exerciseId) {
  const favorites = getFavorites();
  return favorites.includes(exerciseId);
}

/**
 * Toggle favorite status for an exercise
 * @param {string} exerciseId - Exercise ID to toggle
 * @returns {{isFavorite: boolean, success: boolean}}
 */
export function toggleFavorite(exerciseId) {
  if (isFavorite(exerciseId)) {
    const success = removeFavorite(exerciseId);
    return { isFavorite: false, success };
  } else {
    const success = addFavorite(exerciseId);
    return { isFavorite: true, success };
  }
}

/**
 * Clear all favorites
 * @returns {boolean} Success status
 */
export function clearFavorites() {
  try {
    localStorage.removeItem(FAVORITES_KEY);
    return true;
  } catch (error) {
    console.error('Error clearing favorites:', error);
    return false;
  }
}

/**
 * Get the count of favorite exercises
 * @returns {number}
 */
export function getFavoritesCount() {
  return getFavorites().length;
}

export default {
  getFavorites,
  addFavorite,
  removeFavorite,
  isFavorite,
  toggleFavorite,
  clearFavorites,
  getFavoritesCount,
};
