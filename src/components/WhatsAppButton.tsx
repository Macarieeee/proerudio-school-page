import { useLocation } from 'react-router-dom';
import '@/styles/school-navigation.css';

export default function WhatsAppButton() {
  const { pathname } = useLocation();

  return (
    <a
      href="https://wa.me/40724527838"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Scrie-ne pe WhatsApp la 0724 527 838"
      title="Scrie-ne pe WhatsApp"
      data-registration={pathname.startsWith('/inscriere')}
      className="school-whatsapp fixed z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#128C4A] text-white shadow-lg transition-colors hover:bg-[#0D703B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#128C4A]"
      style={{ right: 'max(20px, env(safe-area-inset-right))', bottom: 'max(20px, env(safe-area-inset-bottom))' }}
    >
      <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M20.5 11.6a8.6 8.6 0 0 1-12.8 7.5L3 20.5l1.4-4.6a8.6 8.6 0 1 1 16.1-4.3Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
        <path d="m8.2 7.2 1.4-.2 1 2.4-.9 1.1c.7 1.5 1.9 2.7 3.4 3.3l1-1 2.5 1-.2 1.5c-.2 1-1.3 1.5-2.3 1.2-3.8-1-6.7-3.9-7.5-7.1-.2-.9.5-1.9 1.6-2.2Z" fill="currentColor" />
      </svg>
    </a>
  );
}
