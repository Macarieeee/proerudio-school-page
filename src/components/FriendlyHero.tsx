import { ArrowDown, ArrowUpRight, BookOpen, Pencil, Sparkles, Sun } from 'lucide-react';
import { Link } from 'react-router-dom';
import { homeHero } from '@/data/home-hero';
import heroImage from '@/assets/friendly-children-classroom.avif';

export default function FriendlyHero() {
  return <section className="friendly-hero" aria-labelledby="friendly-home-title">
    <div className="friendly-hero-orbit" aria-hidden="true" />
    <div className="friendly-hero-inner">
      <div className="friendly-hero-copy">
        <div className="friendly-hero-doodles" aria-hidden="true">
          <span><BookOpen /></span><span><Pencil /></span><span><Sparkles /></span>
          <svg viewBox="0 0 120 30" fill="none"><path d="M4 20c16-34 25 27 42-5s23 23 43-3c9-11 16-10 26-5" stroke="currentColor" strokeWidth="4" strokeLinecap="round" /></svg>
        </div>
        <h1 id="friendly-home-title">{homeHero.title}</h1>
        <p>{homeHero.description}</p>
        <div className="friendly-hero-actions">
          <Link className="friendly-button friendly-button-blue" to={homeHero.coursesHref}>{homeHero.coursesLabel}<ArrowUpRight aria-hidden="true" /></Link>
          <Link className="friendly-button friendly-button-white" to={homeHero.registrationHref}>{homeHero.registrationLabel}<ArrowUpRight aria-hidden="true" /></Link>
        </div>
      </div>
      <div className="friendly-hero-visual">
        <div className="friendly-photo-frame"><img src={heroImage} alt="Copii învățând împreună la cursul de limba engleză" fetchPriority="high" /></div>
        <div className="friendly-sun" aria-hidden="true"><Sun /></div>
        <div className="friendly-book" aria-hidden="true"><BookOpen /></div>
        <svg className="friendly-photo-scribble" viewBox="0 0 160 110" fill="none" aria-hidden="true"><path d="M5 80c54 49 128-7 81-45-26-21-66 7-44 25 29 24 68-32 89-50m-28 2 31-6-4 30" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></svg>
        <span className="friendly-dot friendly-dot-one" aria-hidden="true" />
        <span className="friendly-dot friendly-dot-two" aria-hidden="true" />
      </div>
    </div>
    <a className="friendly-scroll" href="#friendly-courses" aria-label="Explorează cursurile" onClick={event => {
      event.preventDefault();
      document.getElementById('friendly-courses')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    }}><ArrowDown aria-hidden="true" /></a>
  </section>;
}
