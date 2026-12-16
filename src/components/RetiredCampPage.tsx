import { Link } from 'react-router-dom';

export default function RetiredCampPage() {
  return <main className="container mx-auto space-y-4 px-4 py-16">
    <h1 className="text-2xl font-bold">Această pagină de tabără a fost arhivată</h1>
    <p>Descoperă oferta actuală pe site-ul dedicat taberelor Pro Erudio.</p>
    <div className="flex flex-wrap gap-4">
      <a href="https://tabere.proerudio.ro/" className="underline">Vezi taberele Pro Erudio</a>
      <Link to="/" className="underline">Înapoi la pagina principală</Link>
    </div>
  </main>;
}
