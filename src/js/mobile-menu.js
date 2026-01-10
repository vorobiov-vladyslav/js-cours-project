/**
 * Mobile Menu Component
 */

/**
 * Set active navigation link based on current page
 */
function setActiveNavLink() {
  const currentPath = window.location.pathname;
  const isHome = currentPath.endsWith('index.html') || currentPath === '/' || currentPath.endsWith('/');
  const isFavorites = currentPath.endsWith('favorites.html');

  const navLinks = document.querySelectorAll('[data-nav]');
  navLinks.forEach(link => {
    const nav = link.dataset.nav;
    if ((nav === 'home' && isHome) || (nav === 'favorites' && isFavorites)) {
      link.classList.add('is-active');
    }
  });
}

export function initMobileMenu() {
  // Set active navigation link
  setActiveNavLink();
  const menuOpenBtn = document.querySelector('[data-menu-open]');
  const menuCloseBtn = document.querySelector('[data-menu-close]');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuLinks = document.querySelectorAll('[data-menu-link]');

  if (!menuOpenBtn || !menuCloseBtn || !mobileMenu) {
    return;
  }

  function openMenu() {
    mobileMenu.classList.add('is-open');
    mobileMenu.setAttribute('aria-hidden', 'false');
    menuOpenBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    mobileMenu.classList.remove('is-open');
    mobileMenu.setAttribute('aria-hidden', 'true');
    menuOpenBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  function handleKeyDown(event) {
    if (event.key === 'Escape') {
      closeMenu();
    }
  }

  function handleBackdropClick(event) {
    if (event.target === mobileMenu) {
      closeMenu();
    }
  }

  // Event listeners
  menuOpenBtn.addEventListener('click', openMenu);
  menuCloseBtn.addEventListener('click', closeMenu);
  mobileMenu.addEventListener('click', handleBackdropClick);
  document.addEventListener('keydown', handleKeyDown);

  // Close menu when clicking on navigation links
  menuLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Close menu on window resize (when switching to tablet/desktop)
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 768 && mobileMenu.classList.contains('is-open')) {
      closeMenu();
    }
  });
}
