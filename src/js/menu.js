/**
 * Menu Module - Mobile menu toggle logic
 */

let menuElement = null;
let backdropElement = null;
let isMenuOpen = false;

/**
 * Open the mobile menu
 */
export function openMenu() {
  if (!menuElement || !backdropElement) {
    console.error('Menu elements not initialized');
    return;
  }

  menuElement.classList.add('is-open');
  backdropElement.classList.add('is-open');
  document.body.classList.add('menu-open');
  isMenuOpen = true;

  // Add event listeners
  document.addEventListener('keydown', handleEscapeKey);
}

/**
 * Close the mobile menu
 */
export function closeMenu() {
  if (!menuElement || !backdropElement) {
    return;
  }

  menuElement.classList.remove('is-open');
  backdropElement.classList.remove('is-open');
  document.body.classList.remove('menu-open');
  isMenuOpen = false;

  // Remove event listeners
  document.removeEventListener('keydown', handleEscapeKey);
}

/**
 * Toggle the mobile menu
 */
export function toggleMenu() {
  if (isMenuOpen) {
    closeMenu();
  } else {
    openMenu();
  }
}

/**
 * Handle Escape key press
 * @param {KeyboardEvent} event
 */
function handleEscapeKey(event) {
  if (event.key === 'Escape') {
    closeMenu();
  }
}

/**
 * Initialize the mobile menu
 */
export function initMenu() {
  menuElement = document.querySelector('[data-menu]');
  backdropElement = document.querySelector('[data-menu-backdrop]');

  if (!menuElement || !backdropElement) {
    // Menu elements not found - this is OK on pages without mobile menu
    return;
  }

  // Open button
  const openButton = document.querySelector('[data-menu-open]');
  if (openButton) {
    openButton.addEventListener('click', openMenu);
  }

  // Close button
  const closeButton = document.querySelector('[data-menu-close]');
  if (closeButton) {
    closeButton.addEventListener('click', closeMenu);
  }

  // Backdrop click
  backdropElement.addEventListener('click', closeMenu);

  // Close menu on link click
  const menuLinks = menuElement.querySelectorAll('.mobile-menu__link');
  menuLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Close menu on window resize to tablet/desktop size
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 768 && isMenuOpen) {
      closeMenu();
    }
  });
}

/**
 * Check if menu is currently open
 * @returns {boolean}
 */
export function isOpen() {
  return isMenuOpen;
}

export default {
  openMenu,
  closeMenu,
  toggleMenu,
  initMenu,
  isOpen,
};
