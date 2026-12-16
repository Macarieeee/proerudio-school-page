import { ResponsivePhoto } from '@/components/ResponsivePhoto';
import { MessageCircleMore } from 'lucide-react';
import ContactDetails, { ContactActions } from '@/components/ContactDetails';
import ContentPageLayout from '@/components/ContentPageLayout';
import FriendlyDoodles from '@/components/FriendlyDoodles';
import { useFriendlyReveal } from '@/hooks/useFriendlyReveal';
import photo from '@/assets/contact.jpeg';
import '@/styles/friendly-home.css';
import '@/styles/friendly-contact.css';

export default function FriendlyContact() {
  const root = useFriendlyReveal<HTMLDivElement>('.school-doodles, .contact-quick-card, .contact-hours, .contact-parents, .contact-location');
  return <div ref={root} className="friendly-home friendly-contact">
    <ContentPageLayout bodyClass="pb-16" hero={
      <section className="contact-banner">
        <div>
          <FriendlyDoodles theme="study" />
          <h1>Contact</h1>
          <h2>Întrebări sau nelămuriri? <span>Hai să vorbim.</span></h2>
          <ContactActions />
        </div>
        <div className="contact-portrait" aria-hidden="true">
          <ResponsivePhoto variant="hero" sizes="(max-width: 767px) min(82vw, 380px), 37vw" src={photo} alt="" />
          <svg className="hello-sun" viewBox="0 0 64 64" fill="none" stroke="#674311" strokeWidth="3" strokeLinecap="round">
            <g stroke="#ec9700" strokeWidth="4">
              {Array.from({ length: 12 }, (_, i) => <path key={i} transform={`rotate(${i * 30} 32 32)`} d="M32 3v5" />)}
            </g>
            <circle cx="32" cy="32" r="20" fill="#ffda56" stroke="none" />
            <path d="M25 28v3m14-3v3" className="sun-eyes" />
            <path d="M26 37q6 8 12 0" />
            <path d="M19 35h3m20 0h3" stroke="#f08a60" />
          </svg>
          <MessageCircleMore />
          <FriendlyDoodles theme="sunshine" flip />
        </div>
      </section>
    }>
      <ContactDetails showIntro={false} />
    </ContentPageLayout>
  </div>;
}
