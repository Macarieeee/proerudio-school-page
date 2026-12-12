import { useEffect, useRef } from 'react';

export function useFriendlyReveal<T extends HTMLElement>(selector: string) {
  const content = useRef<T>(null);
  useEffect(() => {
    const root = content.current;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!root || motion.matches || !('IntersectionObserver' in window)) return;
    const elements = root.querySelectorAll<HTMLElement>(selector);
    const revealAll = () => elements.forEach(element => element.removeAttribute('data-friendly-reveal'));
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.setAttribute('data-friendly-reveal', 'visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.01 });
    elements.forEach(element => {
      if (element.getBoundingClientRect().top > window.innerHeight) {
        element.setAttribute('data-friendly-reveal', 'waiting');
        observer.observe(element);
      }
    });
    motion.addEventListener('change', revealAll);
    return () => { observer.disconnect(); revealAll(); motion.removeEventListener('change', revealAll); };
  }, [selector]);
  return content;
}
