// Theme preference: "system" (follow the OS), "light" or "dark". The resolved theme is written to
// <html data-theme> as "light", "dark", "system-light" or "system-dark".
export const STORAGE_KEY = 'webauthn-theme-preference';
export const THEME_CHANGE_EVENT = 'themechange';

const PREFERENCES = ['system', 'light', 'dark'];

const darkQuery = () => window.matchMedia('(prefers-color-scheme: dark)');

export const readPreference = () => {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return PREFERENCES.includes(stored) ? stored : 'system';
  } catch (e) {
    return 'system';
  }
};

export const resolveTheme = (preference, systemIsDark) =>
  preference === 'system' ? `system-${systemIsDark ? 'dark' : 'light'}` : preference;

export const isDarkTheme = () => !document.documentElement.dataset.theme.includes('light');

const persist = (preference) => {
  try {
    window.localStorage.setItem(STORAGE_KEY, preference);
  } catch (e) {
    // Ignore storage write failures.
  }
};

export const applyPreference = (preference) => {
  document.documentElement.dataset.theme = resolveTheme(preference, darkQuery().matches);
  persist(preference);
  window.dispatchEvent(new CustomEvent(THEME_CHANGE_EVENT, { detail: preference }));
};

// While the visitor has not picked a theme, keep following the OS setting.
export const followSystemTheme = () => {
  darkQuery().addEventListener('change', () => {
    if (readPreference() === 'system') applyPreference('system');
  });
};
