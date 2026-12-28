import gsap from 'gsap';

const STORAGE_KEY = 'jbn-theme';

/**
 * Light / dark theme toggle with localStorage persistence and system fallback.
 */
export function initThemeToggle(root) {
  const btn = root.querySelector('#theme-toggle-btn');
  if (!btn) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function syncButton(theme) {
    const isDark = theme === 'dark';
    btn.setAttribute('aria-pressed', String(isDark));
    btn.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
    btn.dataset.themeState = theme;
  }

  const initialTheme = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
  syncButton(initialTheme);

  btn.addEventListener('click', () => {
    const current = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
    const next = current === 'dark' ? 'light' : 'dark';

    if (next === 'dark') {
      document.documentElement.dataset.theme = 'dark';
    } else {
      delete document.documentElement.dataset.theme;
    }

    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage failures in restricted contexts
    }

    syncButton(next);

    if (!reducedMotion) {
      const icon = btn.querySelector('.theme-icon');
      if (icon) {
        gsap.fromTo(
          icon,
          { rotate: -35, scale: 0.75 },
          { rotate: 0, scale: 1, duration: 0.35, ease: 'back.out(1.8)' }
        );
      }
    }
  });
}
