/**
 * Notification / Toast Component
 */

const NOTIFICATION_DURATION = 4000;

/**
 * Show a notification
 * @param {Object} options - Notification options
 * @param {string} options.type - 'success' | 'error'
 * @param {string} options.title - Notification title
 * @param {string} options.message - Notification message
 * @param {number} options.duration - Duration in ms (default: 4000)
 */
export function showNotification({ type = 'success', title, message, duration = NOTIFICATION_DURATION }) {
  // Create notification element
  const notification = document.createElement('div');
  notification.className = `notification notification--${type}`;

  notification.innerHTML = `
    <svg class="notification__icon" width="24" height="24">
      <use href="./img/icons.svg#icon-${type === 'success' ? 'check' : 'error'}"></use>
    </svg>
    <div class="notification__content">
      <p class="notification__title">${title}</p>
      <p class="notification__message">${message}</p>
    </div>
    <button class="notification__close" type="button" aria-label="Close notification">
      <svg class="notification__close-icon" width="12" height="12">
        <use href="./img/icons.svg#icon-close"></use>
      </svg>
    </button>
  `;

  // Get or create notification container
  let container = document.querySelector('.notification-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'notification-container';
    document.body.appendChild(container);
  }

  // Add notification to container
  container.appendChild(notification);

  // Trigger animation
  requestAnimationFrame(() => {
    notification.classList.add('is-visible');
  });

  // Auto-hide after duration
  const hideTimeout = setTimeout(() => {
    hideNotification(notification);
  }, duration);

  // Close button handler
  const closeBtn = notification.querySelector('.notification__close');
  closeBtn.addEventListener('click', () => {
    clearTimeout(hideTimeout);
    hideNotification(notification);
  });
}

/**
 * Hide and remove notification
 * @param {HTMLElement} notification - Notification element
 */
function hideNotification(notification) {
  notification.classList.remove('is-visible');

  notification.addEventListener('transitionend', () => {
    notification.remove();

    // Remove container if empty
    const container = document.querySelector('.notification-container');
    if (container && container.children.length === 0) {
      container.remove();
    }
  }, { once: true });
}

/**
 * Show success notification
 * @param {string} message - Success message
 */
export function showSuccess(message) {
  showNotification({
    type: 'success',
    title: 'Success',
    message,
  });
}

/**
 * Show error notification
 * @param {string} message - Error message
 */
export function showError(message) {
  showNotification({
    type: 'error',
    title: 'Error',
    message,
  });
}
