import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FriendlyDoodles from '@/components/FriendlyDoodles';
import '@/styles/friendly-site.css';

export default function NotFound() {
  return <div className="friendly-home friendly-site min-h-screen">
    <Header />
    <main id="continut-principal" tabIndex={-1} className="pt-[var(--site-header-height,88px)]">
      <section className="not-found-content">
        <FriendlyDoodles theme="explore" />
        <h1>404</h1>
        <p>Pagina căutată nu a fost găsită.</p>
        <Link to="/" className="friendly-button friendly-button-blue">Înapoi la pagina principală</Link>
      </section>
    </main>
    <Footer />
  </div>;
}
