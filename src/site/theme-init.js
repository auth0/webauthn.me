// Runs synchronously in <head>, before first paint, so the page never flashes the wrong theme.
import { readPreference, resolveTheme } from './theme';

try {
  const systemIsDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.dataset.theme = resolveTheme(readPreference(), systemIsDark);
} catch (e) {
  document.documentElement.dataset.theme = 'system-dark';
}
