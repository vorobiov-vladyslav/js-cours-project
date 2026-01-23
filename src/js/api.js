/**
 * API Module - YourEnergy API wrapper functions
 */

const BASE_URL = 'https://your-energy.b.goit.study/api';

/**
 * Generic fetch wrapper with error handling
 */
async function fetchData(endpoint, options = {}) {
  const url = `${BASE_URL}${endpoint}`;

  try {
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
      },
      ...options,
    });

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error(`API Error (${endpoint}):`, error);
    throw error;
  }
}

/**
 * Get quote of the day
 * @returns {Promise<{quote: string, author: string}>}
 */
export async function getQuote() {
  return fetchData('/quote');
}

/**
 * Get filter categories (Muscles, Body parts, Equipment)
 * @param {string} filter - Filter type: 'Muscles' | 'Body parts' | 'Equipment'
 * @param {number} page - Page number
 * @param {number} limit - Items per page
 * @returns {Promise<{results: Array, totalPages: number, page: number}>}
 */
export async function getFilters(filter = 'Muscles', page = 1, limit = 12) {
  const params = new URLSearchParams({
    filter,
    page: page.toString(),
    limit: limit.toString(),
  });

  return fetchData(`/filters?${params}`);
}

/**
 * Get exercises list with filters
 * @param {Object} params - Query parameters
 * @param {string} [params.bodypart] - Body part filter
 * @param {string} [params.muscles] - Muscles filter
 * @param {string} [params.equipment] - Equipment filter
 * @param {string} [params.keyword] - Search keyword
 * @param {number} [params.page] - Page number
 * @param {number} [params.limit] - Items per page
 * @returns {Promise<{results: Array, totalPages: number, page: number}>}
 */
export async function getExercises(params = {}) {
  const queryParams = new URLSearchParams();

  // Add only non-empty parameters
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      queryParams.append(key, value.toString());
    }
  });

  // Set defaults
  if (!queryParams.has('page')) {
    queryParams.set('page', '1');
  }
  if (!queryParams.has('limit')) {
    queryParams.set('limit', '10');
  }

  return fetchData(`/exercises?${queryParams}`);
}

/**
 * Get exercise details by ID
 * @param {string} id - Exercise ID
 * @returns {Promise<Object>}
 */
export async function getExerciseById(id) {
  return fetchData(`/exercises/${id}`);
}

/**
 * Rate an exercise
 * @param {string} id - Exercise ID
 * @param {Object} ratingData - Rating data
 * @param {number} ratingData.rate - Rating value (1-5)
 * @param {string} ratingData.email - User email
 * @param {string} ratingData.review - Review text
 * @returns {Promise<Object>}
 */
export async function rateExercise(id, ratingData) {
  return fetchData(`/exercises/${id}/rating`, {
    method: 'PATCH',
    body: JSON.stringify(ratingData),
  });
}

/**
 * Subscribe to newsletter
 * @param {string} email - User email
 * @returns {Promise<Object>}
 */
export async function subscribe(email) {
  return fetchData('/subscription', {
    method: 'POST',
    body: JSON.stringify({ email }),
  });
}

export default {
  getQuote,
  getFilters,
  getExercises,
  getExerciseById,
  rateExercise,
  subscribe,
};
