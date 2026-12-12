import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const instant = 'instant' as ScrollBehavior;

export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: instant });
    if (!hash) return;

    // Jump to the anchor once the new page has laid out (#slug links, e.g. footer → /services#…).
    const id = decodeURIComponent(hash.slice(1));
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: instant, block: 'start' });
    }, 50);
    return () => window.clearTimeout(timer);
  }, [pathname, hash]);

  return null;
}
