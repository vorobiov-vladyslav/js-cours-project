/**
 * Pagination Component
 */

/**
 * Render pagination
 * @param {Object} options - Pagination options
 * @param {HTMLElement} options.container - Container element for pagination
 * @param {number} options.currentPage - Current page number
 * @param {number} options.totalPages - Total number of pages
 * @param {Function} options.onPageChange - Callback when page changes
 */
export function renderPagination({ container, currentPage, totalPages, onPageChange }) {
  if (!container || totalPages <= 1) {
    if (container) container.hidden = true;
    return;
  }

  container.hidden = false;

  const firstBtn = container.querySelector('.pagination__first');
  const prevBtn = container.querySelector('.pagination__prev');
  const nextBtn = container.querySelector('.pagination__next');
  const lastBtn = container.querySelector('.pagination__last');
  const listContainer = container.querySelector('.pagination__list');

  if (!prevBtn || !nextBtn || !listContainer) {
    return;
  }

  // Update button states
  const isFirstPage = currentPage <= 1;
  const isLastPage = currentPage >= totalPages;

  if (firstBtn) firstBtn.disabled = isFirstPage;
  prevBtn.disabled = isFirstPage;
  nextBtn.disabled = isLastPage;
  if (lastBtn) lastBtn.disabled = isLastPage;

  // Generate page numbers
  const pages = generatePageNumbers(currentPage, totalPages);

  // Remove old event listeners by cloning elements
  const newFirstBtn = firstBtn ? firstBtn.cloneNode(true) : null;
  const newPrevBtn = prevBtn.cloneNode(true);
  const newNextBtn = nextBtn.cloneNode(true);
  const newLastBtn = lastBtn ? lastBtn.cloneNode(true) : null;
  const newListContainer = listContainer.cloneNode(false); // Clone without children

  if (firstBtn && newFirstBtn) firstBtn.parentNode.replaceChild(newFirstBtn, firstBtn);
  prevBtn.parentNode.replaceChild(newPrevBtn, prevBtn);
  nextBtn.parentNode.replaceChild(newNextBtn, nextBtn);
  if (lastBtn && newLastBtn) lastBtn.parentNode.replaceChild(newLastBtn, lastBtn);
  listContainer.parentNode.replaceChild(newListContainer, listContainer);

  // Render page buttons
  newListContainer.innerHTML = pages
    .map(page => {
      if (page === '...') {
        return `<li class="pagination__item"><span class="pagination__ellipsis">...</span></li>`;
      }
      const isActive = page === currentPage;
      return `
        <li class="pagination__item">
          <button
            class="pagination__page${isActive ? ' is-active' : ''}"
            type="button"
            data-page="${page}"
            ${isActive ? 'aria-current="page"' : ''}
          >
            ${page}
          </button>
        </li>
      `;
    })
    .join('');

  // Add event listeners
  if (newFirstBtn) {
    newFirstBtn.addEventListener('click', () => {
      if (currentPage > 1) {
        onPageChange(1);
      }
    });
  }

  newPrevBtn.addEventListener('click', () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  });

  newNextBtn.addEventListener('click', () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  });

  if (newLastBtn) {
    newLastBtn.addEventListener('click', () => {
      if (currentPage < totalPages) {
        onPageChange(totalPages);
      }
    });
  }

  newListContainer.addEventListener('click', event => {
    const pageBtn = event.target.closest('[data-page]');
    if (pageBtn) {
      const page = parseInt(pageBtn.dataset.page, 10);
      if (page !== currentPage) {
        onPageChange(page);
      }
    }
  });
}

/**
 * Generate array of page numbers with ellipsis
 * @param {number} current - Current page
 * @param {number} total - Total pages
 * @returns {Array} - Array of page numbers and '...'
 */
function generatePageNumbers(current, total) {
  const delta = 1; // Number of pages to show around current page
  const range = [];
  const rangeWithDots = [];

  // Always include first page, last page, and pages around current
  for (let i = 1; i <= total; i++) {
    if (
      i === 1 ||
      i === total ||
      (i >= current - delta && i <= current + delta)
    ) {
      range.push(i);
    }
  }

  // Add ellipsis where needed
  let prev;
  for (const page of range) {
    if (prev) {
      if (page - prev === 2) {
        rangeWithDots.push(prev + 1);
      } else if (page - prev !== 1) {
        rangeWithDots.push('...');
      }
    }
    rangeWithDots.push(page);
    prev = page;
  }

  return rangeWithDots;
}

/**
 * Hide pagination
 * @param {HTMLElement} container - Pagination container
 */
export function hidePagination(container) {
  if (container) {
    container.hidden = true;
  }
}
