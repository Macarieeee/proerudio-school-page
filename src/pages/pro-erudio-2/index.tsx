import FriendlyDoodles from '@/components/FriendlyDoodles';
import { useFriendlyReveal } from '@/hooks/useFriendlyReveal';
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
  const content = useFriendlyReveal<HTMLElement>('.friendly-part > section > .container > *, .friendly-stats > section, .school-doodles');

  return <div className="friendly-home min-h-screen">
    <Header />
    <main ref={content} className="pt-[var(--site-header-height,88px)]">
      <FriendlyHero />
      <div className="friendly-stats"><StatsSection /></div>
      <div id="friendly-courses" className="friendly-part friendly-courses"><FriendlyDoodles theme="study" /><CoursesSection englishlandHref="/join-us-in-englishland-2/" /></div>
      <div className="friendly-part friendly-advantages"><FriendlyDoodles theme="explore" flip /><WhyChooseSection /></div>
      <div className="friendly-part friendly-gold"><AboutUsSection /></div>
      <div className="friendly-part friendly-life"><FriendlyDoodles theme="play" /><PersonalDevelopmentSection /></div>
      <div className="friendly-part friendly-summer"><FriendlyDoodles theme="sunshine" flip /><SummerCampsSection /></div>
      <div className="friendly-part friendly-blog"><BlogSection /></div>
      <div className="friendly-part friendly-family"><FriendlyDoodles theme="study" /><TestimonialsSection /></div>
    </main>
    <Footer />
  </div>;
}
