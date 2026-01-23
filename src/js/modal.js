/**
 * Modal Module - Modal open/close logic
 */

let currentModal = null;

/**
 * Open a modal by its ID
 * @param {string} modalId - The ID of the modal element
 */
export function openModal(modalId) {
  const modal = document.getElementById(modalId);

  if (!modal) {
    console.error(`Modal with ID "${modalId}" not found`);
    return;
  }

  // Close any currently open modal
  if (currentModal) {
    closeModal(currentModal.id);
  }

  modal.classList.add('is-open');
  document.body.classList.add('modal-open');
  currentModal = modal;

  // Add event listeners
  modal.addEventListener('click', handleBackdropClick);
  document.addEventListener('keydown', handleEscapeKey);
}

/**
 * Close a modal by its ID
 * @param {string} [modalId] - The ID of the modal element (optional, closes current modal if not specified)
 */
export function closeModal(modalId) {
  const modal = modalId ? document.getElementById(modalId) : currentModal;

  if (!modal) {
    return;
  }

  modal.classList.remove('is-open');
  document.body.classList.remove('modal-open');

  // Remove event listeners
  modal.removeEventListener('click', handleBackdropClick);
  document.removeEventListener('keydown', handleEscapeKey);

  currentModal = null;
}

/**
 * Toggle a modal's visibility
 * @param {string} modalId - The ID of the modal element
 */
export function toggleModal(modalId) {
  const modal = document.getElementById(modalId);

  if (!modal) {
    console.error(`Modal with ID "${modalId}" not found`);
    return;
  }

  if (modal.classList.contains('is-open')) {
    closeModal(modalId);
  } else {
    openModal(modalId);
  }
}

/**
 * Handle click on modal backdrop
 * @param {Event} event
 */
function handleBackdropClick(event) {
  if (event.target === event.currentTarget) {
    closeModal();
  }
}

/**
 * Handle Escape key press
 * @param {KeyboardEvent} event
 */
function handleEscapeKey(event) {
  if (event.key === 'Escape') {
    closeModal();
  }
}

/**
 * Initialize modal close buttons
 */
export function initModals() {
  // Add click handlers to all close buttons
  document.querySelectorAll('[data-modal-close]').forEach(button => {
    button.addEventListener('click', () => closeModal());
  });
}

/**
 * Check if any modal is currently open
 * @returns {boolean}
 */
export function isModalOpen() {
  return currentModal !== null;
}

/**
 * Get the currently open modal
 * @returns {HTMLElement|null}
 */
export function getCurrentModal() {
  return currentModal;
}

export default {
  openModal,
  closeModal,
  toggleModal,
  initModals,
  isModalOpen,
  getCurrentModal,
};
