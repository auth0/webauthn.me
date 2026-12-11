const OPEN_CLASS = 'mobile-nav__nav--open';

const setOpen = (button, menu, open) => {
  menu.classList.toggle(OPEN_CLASS, open);
  button.setAttribute('aria-expanded', String(open));
  button.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
};

export const initMobileNav = () => {
  const button = document.querySelector('[data-mobile-menu-button]');
  const menu = document.querySelector('[data-mobile-menu]');
  if (!button || !menu) return;

  const isOpen = () => menu.classList.contains(OPEN_CLASS);

  button.addEventListener('click', () => setOpen(button, menu, !isOpen()));
  menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) setOpen(button, menu, false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) setOpen(button, menu, false);
  });
  // The panel is mobile-only: close it when the viewport grows to the desktop layout
  window.matchMedia('(min-width: 992px)').addEventListener('change', (event) => {
    if (event.matches) setOpen(button, menu, false);
  });
};
