import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function ScrollToPage() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const root = document.getElementById('root');
    const committedUrl = window.location.pathname;
    if (!root) return;
    root.dataset.siteReady = committedUrl;
    return () => {
      if (root.dataset.siteReady === committedUrl) delete root.dataset.siteReady;
    };
  }, [pathname]);

  useEffect(() => {
    if (hash) {
      let id = hash.slice(1);
      try { id = decodeURIComponent(id); } catch { /* Leave a malformed fragment literal. */ }
      const target = document.getElementById(id);
      if (target) { target.scrollIntoView(); return; }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname, hash]);
  return null;
}
