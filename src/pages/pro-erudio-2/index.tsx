import { useEffect, useRef } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FriendlyHero from '@/components/FriendlyHero';
import StatsSection from '@/components/StatsSection';
import CoursesSection from '@/components/CoursesSection';
import WhyChooseSection from '@/components/WhyChooseSection';
import AboutUsSection from '@/components/AboutUsSection';
import PersonalDevelopmentSection from '@/components/PersonalDevelopmentSection';
import SummerCampsSection from '@/components/SummerCampsSection';
import BlogSection from '@/components/BlogSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import '@/styles/friendly-home.css';

/** Same live content and actions as the original homepage, with an independent presentation. */
export default function FriendlyHome() {
  const content = useRef<HTMLElement>(null);
  useEffect(() => {
    const root = content.current;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!root || motion.matches || !('IntersectionObserver' in window)) return;
    const elements = root.querySelectorAll<HTMLElement>('.friendly-part > section > .container > *, .friendly-stats > section');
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
  }, []);

  return <div className="friendly-home min-h-screen">
    <Header />
    <main ref={content} className="pt-[var(--site-header-height,88px)]">
      <FriendlyHero />
      <div className="friendly-stats"><StatsSection /></div>
      <div id="friendly-courses" className="friendly-part friendly-courses"><CoursesSection englishlandHref="/join-us-in-englishland-2/" /></div>
      <div className="friendly-part friendly-advantages"><WhyChooseSection /></div>
      <div className="friendly-part friendly-gold"><AboutUsSection /></div>
      <div className="friendly-part friendly-life"><PersonalDevelopmentSection /></div>
      <div className="friendly-part friendly-summer"><SummerCampsSection /></div>
      <div className="friendly-part friendly-blog"><BlogSection /></div>
      <div className="friendly-part friendly-family"><TestimonialsSection /></div>
    </main>
    <Footer />
  </div>;
}
