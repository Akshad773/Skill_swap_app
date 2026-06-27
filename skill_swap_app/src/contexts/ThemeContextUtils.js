export function applyThemeToDocument(darkMode) {
  localStorage.setItem('skillswap-theme', darkMode ? 'dark' : 'light');
  document.documentElement.setAttribute(
    'data-theme',
    darkMode ? 'dark' : 'light'
  );
}

