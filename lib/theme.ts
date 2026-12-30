export type Theme = "light" | "dark";

export const THEME_STORAGE_KEY = "aditya-portfolio-theme";

/**
 * Inline script executed before first paint inside <head> to apply the resolved
 * theme class (.dark) and color-scheme without a flash of unstyled content.
 */
export const THEME_INIT_SCRIPT = `
(function () {
  try {
    var stored = window.localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});
    var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    var theme = stored === 'light' || stored === 'dark' ? stored : (prefersDark ? 'dark' : 'light');
    var root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.style.colorScheme = 'dark';
    } else {
      root.classList.remove('dark');
      root.style.colorScheme = 'light';
    }
    root.dataset.theme = theme;
  } catch (e) {}
})();
`.trim();
