import { Mail, ShieldCheck } from 'lucide-react';

export default function DiplomasFacebookPost() {
  return <section className="diplomas-facebook" aria-labelledby="diplomas-private-title">
    <div className="diplomas-facebook-intro">
      <ShieldCheck aria-hidden="true" />
      <h2 id="diplomas-private-title">Păstrăm datele copilului în siguranță</h2>
      <p>Un părinte sau tutore poate contacta direct secretariatul pentru verificarea participării la cursuri. Nu publica diplome, rapoarte de progres sau datele copilului în comentarii publice.</p>
      <p>Nu trimite documente la primul contact. Dacă echipa solicită ulterior o copie, acoperă numele complet al copilului, data nașterii, codurile, semnăturile și orice alte informații care nu sunt necesare verificării.</p>
      <a className="diplomas-facebook-button" href="mailto:office@proerudio.ro"><Mail aria-hidden="true" /> Contactează secretariatul</a>
    </div>
  </section>;
}
