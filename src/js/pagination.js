/**
 * Pagination Module - Pagination component
 */

/**
 * Generate pagination HTML
 * @param {Object} options - Pagination options
 * @param {number} options.currentPage - Current page number
 * @param {number} options.totalPages - Total number of pages
 * @param {Function} options.onPageChange - Callback function when page changes
 * @returns {string} HTML string
 */
export function renderPagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) {
    return '';
  }

  const pages = generatePageNumbers(currentPage, totalPages);

  return `
    <div class="pagination" data-pagination>
      <button
        class="pagination__btn pagination__arrow"
        ${currentPage === 1 ? 'disabled' : ''}
        data-page="${currentPage - 1}"
        aria-label="Previous page"
      >
        <svg width="18" height="18">
          <use href="./img/sprite.svg#icon-chevron-left"></use>
        </svg>
      </button>

      <div class="pagination__pages">
        ${pages
          .map(page => {
            if (page === '...') {
              return '<span class="pagination__dots">...</span>';
            }
            return `
              <button
                class="pagination__btn ${page === currentPage ? 'active' : ''}"
                data-page="${page}"
                aria-label="Page ${page}"
                ${page === currentPage ? 'aria-current="page"' : ''}
              >
                ${page}
              </button>
            `;
          })
          .join('')}
      </div>

      <button
        class="pagination__btn pagination__arrow"
        ${currentPage === totalPages ? 'disabled' : ''}
        data-page="${currentPage + 1}"
        aria-label="Next page"
      >
        <svg width="18" height="18">
          <use href="./img/sprite.svg#icon-chevron-right"></use>
        </svg>
      </button>
    </div>
  `;
}

/**
 * Generate array of page numbers to display
 * @param {number} current - Current page
 * @param {number} total - Total pages
 * @returns {(number|string)[]} Array of page numbers and '...'
 */
function generatePageNumbers(current, total) {
  const delta = 1; // Number of pages to show around current page
  const pages = [];

  // Always show first page
  pages.push(1);

  // Calculate range around current page
  const rangeStart = Math.max(2, current - delta);
  const rangeEnd = Math.min(total - 1, current + delta);

  // Add ellipsis before range if needed
  if (rangeStart > 2) {
    pages.push('...');
  }

  // Add pages in range
  for (let i = rangeStart; i <= rangeEnd; i++) {
    pages.push(i);
  }

  // Add ellipsis after range if needed
  if (rangeEnd < total - 1) {
    pages.push('...');
  }

  // Always show last page if more than 1 page
  if (total > 1) {
    pages.push(total);
  }

  return pages;
}

/**
 * Initialize pagination event listeners
 * @param {HTMLElement} container - Container element
 * @param {Function} onPageChange - Callback function
 */
export function initPagination(container, onPageChange) {
  const pagination = container.querySelector('[data-pagination]');

  if (!pagination) {
    return;
  }

  pagination.addEventListener('click', event => {
    const button = event.target.closest('[data-page]');

    if (!button || button.disabled) {
      return;
    }

    const page = parseInt(button.dataset.page, 10);

    if (!isNaN(page)) {
      onPageChange(page);
    }
  });
}

/**
 * Update pagination UI
 * @param {HTMLElement} container - Container element
 * @param {number} currentPage - Current page
 * @param {number} totalPages - Total pages
 */
export function updatePagination(container, currentPage, totalPages) {
  const paginationContainer = container.querySelector('.pagination-container');

  if (paginationContainer) {
    paginationContainer.innerHTML = renderPagination({
      currentPage,
      totalPages,
    });

    initPagination(container, page => {
      // Trigger a custom event that can be listened to
      const event = new CustomEvent('pageChange', {
        detail: { page },
        bubbles: true,
      });
      container.dispatchEvent(event);
    });
  }
}

export default {
  renderPagination,
  generatePageNumbers,
  initPagination,
  updatePagination,
};
