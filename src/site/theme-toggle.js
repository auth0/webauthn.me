import { applyPreference, isDarkTheme, THEME_CHANGE_EVENT } from './theme';

const syncToggle = (toggle) => {
  toggle.setAttribute('aria-checked', String(isDarkTheme()));
};

const initToggle = (toggle) => {
  syncToggle(toggle);
  // Enables the knob transition only after the initial state is set, so there is no animation on load
  toggle.dataset.ready = 'true';
  toggle.addEventListener('click', () => applyPreference(isDarkTheme() ? 'light' : 'dark'));
  window.addEventListener(THEME_CHANGE_EVENT, () => syncToggle(toggle));
};

export const initThemeToggles = () =>
  document.querySelectorAll('[data-theme-toggle]').forEach(initToggle);
