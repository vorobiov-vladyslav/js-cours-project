/**
 * API Service for Your Energy App
 * Base URL: https://your-energy.b.goit.study/api
 */

const BASE_URL = 'https://your-energy.b.goit.study/api';

/**
 * Generic fetch wrapper with error handling
 * @param {string} endpoint - API endpoint
 * @param {Object} options - Fetch options
 * @returns {Promise<Object>} - Response data
 */
async function request(endpoint, options = {}) {
  const url = `${BASE_URL}${endpoint}`;

  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      const error = new Error(errorData.message || `HTTP error! status: ${response.status}`);
      error.status = response.status;
      error.data = errorData;
      throw error;
    }

    return await response.json();
  } catch (error) {
    if (error.status) {
      throw error;
    }
    // Network error or other issue
    const networkError = new Error('Network error. Please check your connection.');
    networkError.isNetworkError = true;
    throw networkError;
  }
}

/**
 * Get filters (categories) - Muscles, Body parts, Equipment
 * @param {Object} params - Query parameters
 * @param {string} params.filter - Filter type: 'Muscles' | 'Body parts' | 'Equipment'
 * @param {number} params.page - Page number
 * @param {number} params.limit - Items per page
 * @returns {Promise<Object>} - { page, perPage, totalPages, results: [{ filter, name, imgURL }] }
 */
export async function getFilters({ filter, page = 1, limit = 12 }) {
  const params = new URLSearchParams({
    filter,
    page: String(page),
    limit: String(limit),
  });

  return request(`/filters?${params}`);
}

/**
 * Get exercises with optional filters
 * @param {Object} params - Query parameters
 * @param {string} params.bodypart - Filter by body part
 * @param {string} params.muscles - Filter by muscles
 * @param {string} params.equipment - Filter by equipment
 * @param {string} params.keyword - Search keyword
 * @param {number} params.page - Page number
 * @param {number} params.limit - Items per page
 * @returns {Promise<Object>} - { page, perPage, totalPages, results: [...exercises] }
 */
export async function getExercises({
  bodypart,
  muscles,
  equipment,
  keyword,
  page = 1,
  limit = 10,
} = {}) {
  const params = new URLSearchParams({
    page: String(page),
    limit: String(limit),
  });

  if (bodypart) params.append('bodypart', bodypart);
  if (muscles) params.append('muscles', muscles);
  if (equipment) params.append('equipment', equipment);
  if (keyword) params.append('keyword', keyword);

  return request(`/exercises?${params}`);
}

/**
 * Get a single exercise by ID
 * @param {string} id - Exercise ID
 * @returns {Promise<Object>} - Exercise object
 */
export async function getExerciseById(id) {
  return request(`/exercises/${id}`);
}

/**
 * Submit exercise rating
 * @param {string} id - Exercise ID
 * @param {Object} data - Rating data
 * @param {number} data.rate - Rating value (1-5)
 * @param {string} data.email - User email
 * @param {string} data.review - User review text
 * @returns {Promise<Object>} - Updated exercise
 */
export async function submitRating(id, { rate, email, review }) {
  return request(`/exercises/${id}/rating`, {
    method: 'PATCH',
    body: JSON.stringify({ rate, email, review }),
  });
}

/**
 * Get quote of the day
 * @returns {Promise<Object>} - { author, quote }
 */
export async function getQuote() {
  return request('/quote');
}

/**
 * Subscribe to newsletter
 * @param {string} email - User email
 * @returns {Promise<Object>} - Subscription confirmation
 */
export async function subscribe(email) {
  return request('/subscription', {
    method: 'POST',
    body: JSON.stringify({ email }),
  });
}
