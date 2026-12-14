import { useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';

export function ScrollToTop() {
  const { pathname, search, hash, key } = useLocation();

  useLayoutEffect(() => {
    function resetScroll() {
      if (hash) {
        let id = hash.slice(1);
        try {
          id = decodeURIComponent(id);
        } catch {
          // A malformed fragment can still match a literal element ID.
        }
        const target = document.getElementById(id);
        if (target) {
          target.scrollIntoView({ behavior: 'instant', block: 'start' });
          return;
        }
      }
      // Override the site's smooth scrolling for page navigation.
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }

    resetScroll();
    // Full-page links may be restored from the browser's back/forward cache.
    window.addEventListener('pageshow', resetScroll);
    return () => window.removeEventListener('pageshow', resetScroll);
  }, [pathname, search, hash, key]);

  return null;
}
