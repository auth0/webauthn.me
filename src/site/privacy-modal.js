const OPEN_CLASS = 'privacy-modal--open';

// Clicking the backdrop, pressing Escape or using the close button closes it. Focus moves into
// the dialog while it is open and returns to the control that opened it.
export const initPrivacyModal = () => {
  const modal = document.querySelector('[data-privacy-modal]');
  if (!modal) return;

  const closeButton = modal.querySelector('[data-privacy-close]');
  let opener = null;

  const isOpen = () => modal.classList.contains(OPEN_CLASS);

  const close = () => {
    if (!isOpen()) return;
    modal.classList.remove(OPEN_CLASS);
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    document.removeEventListener('keydown', onKeyDown);
    if (opener) opener.focus();
  };

  function onKeyDown(event) {
    if (event.key === 'Escape') close();
  }

  const open = () => {
    opener = document.activeElement;
    modal.classList.add(OPEN_CLASS);
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    closeButton.focus();
  };

  document.querySelectorAll('[data-privacy-open]').forEach((el) => el.addEventListener('click', open));
  closeButton.addEventListener('click', close);
  modal.addEventListener('click', (event) => {
    if (event.target === modal) close();
  });

  const cookieSettings = modal.querySelector('[data-cookie-settings]');
  if (cookieSettings) {
    cookieSettings.addEventListener('click', () => {
      if (window.OneTrust) window.OneTrust.ToggleInfoDisplay();
    });
  }

  // Deep link used by other Auth0 properties
  if (window.location.hash.includes('your-privacy-choices')) open();
};
