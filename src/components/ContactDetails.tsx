import FriendlyDoodles from '@/components/FriendlyDoodles';
import ConsentEmbed from '@/components/ConsentEmbed';
import { ArrowUpRight, Clock3, Globe, Mail, MapPin, MessageSquare, Phone, UsersRound, Video } from 'lucide-react';
import '@/styles/contact-page.css';

const officeHours = [
  ['Luni', '12.00–19.00'],
  ['Marți', '09.30–19.00'],
  ['Miercuri', '09.30–17.00'],
  ['Joi', '09.30–16.00'],
  ['Vineri', '08.30–14.30'],
];

const locations = [
  {
    name: 'Coșbuc',
    area: 'Sector 5 · Rahova',
    address: 'Bulevardul George Coșbuc nr. 69, Sector 5, Cartier Rahova, București',
    maps: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Pro Erudio Bulevardul George Coșbuc 69 București'),
  },
  {
    name: 'Orizont',
    area: 'Sector 6 · Răzoare, Drumul Sării',
    address: 'Str. Locotenent Aviator Gheorghe Caranda nr. 9–11, sector 6 (Zona Răzoare, Drumul Sării)',
    maps: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Pro Erudio Strada Locotenent Aviator Gheorghe Caranda 9-11 București'),
  },
];

export function ContactActions() {
  return <>
      <p>Găsește mai jos datele de contact, programul secretariatului și informațiile despre cele două sedii Pro Erudio.</p>
      <div className="flex flex-wrap gap-3">
        <a className="contact-primary-action" href="mailto:office@proerudio.ro"><Mail aria-hidden="true" /> Scrie-ne un email <ArrowUpRight aria-hidden="true" /></a>
        <a className="contact-primary-action" href="https://wa.me/40724527838" target="_blank" rel="noopener noreferrer"><MessageSquare aria-hidden="true" /> Contactează-ne pe WhatsApp <ArrowUpRight aria-hidden="true" /></a>
      </div>
  </>;
}

export default function ContactDetails({ showIntro = true }: { showIntro?: boolean }) {
  return <article className="page-content contact-page min-w-0 rounded-2xl border bg-card p-6 shadow-sm md:p-10">
    {showIntro && <>
    <section className="mobile-page-intro mobile-page-intro-no-image" aria-label="Contact">
      <h1>Contact</h1>
    </section>

    <section className="contact-welcome" aria-labelledby="contact-title">
      <span className="contact-eyebrow"><MessageSquare aria-hidden="true" /> Suntem aici pentru tine</span>
      <h2 id="contact-title">Întrebări sau nelămuriri?<br /><span>Hai să vorbim.</span></h2>
      <ContactActions />
    </section>
    </>}
    <section className="contact-quick" aria-label="Contact rapid, valabil pentru ambele sedii">
      <div className="contact-phone-list">
      <div className="contact-quick-card">
        <div className="contact-inline-heading"><span className="contact-icon"><Phone aria-hidden="true" /></span><h3>Secretariat 1 (înscrieri, absențe și plăți)</h3></div>
        <a href="https://wa.me/40771753323" target="_blank" rel="noopener noreferrer">0771 753 323</a>
        <p>Disponibil doar în timpul programului pentru informații referitoare la orar, înscrieri, absențe, recuperări și plăți.</p>
      </div>
      <div className="contact-quick-card">
        <div className="contact-inline-heading"><span className="contact-icon"><Phone aria-hidden="true" /></span><h3>Secretariat 2 (teste de plasare și informații despre evoluția cursanților)</h3></div>
        <a href="https://wa.me/40724527838" target="_blank" rel="noopener noreferrer">0724 527 838</a>
        <p>Disponibil și în afara orelor de program pentru situații de urgență.</p>
      </div>
      </div>
      <section className="contact-hours" aria-labelledby="office-hours-title">
        <div className="contact-inline-heading"><span className="contact-icon"><Clock3 aria-hidden="true" /></span><h2 id="office-hours-title">Program secretariat</h2></div>
        <p>Adelina · etajul 2, sediul Coșbuc</p>
        <dl>{officeHours.map(([day, hours]) => <div key={day}><dt>{day}</dt><dd>{hours}</dd></div>)}</dl>
      </section>
    </section>

    <div className="contact-practical">
      {!showIntro && <FriendlyDoodles theme="play" flip />}


      <section className="contact-parents" aria-labelledby="parents-title">
        <span className="contact-eyebrow"><UsersRound aria-hidden="true" /> Pentru cursanți și părinți</span>
        <h2 id="parents-title">Păstrăm legătura</h2>
        <div className="contact-parent-item">
          <h3>Vrei să discuți cu un profesor?</h3>
          <p>Sunteți cursant/părinte Pro Erudio și doriți să discutați cu unul dintre profesorii noștri? Sunați la <a href="https://wa.me/40771753323" target="_blank" rel="noopener noreferrer">0771 753 323</a> în intervalele puse la dispoziție pentru consultații (orarul îl găsiți afișat în sala de așteptare și trimis pe email la înscriere) sau trimiteți un mesaj pe WhatsApp pentru a solicita o programare.</p>
          <a className="contact-text-action" href="https://wa.me/40724527838" target="_blank" rel="noopener noreferrer"><MessageSquare aria-hidden="true" /> Solicită o programare pe WhatsApp <ArrowUpRight aria-hidden="true" /></a>
        </div>
        <div className="contact-parent-item">
          <h3>Anunță absența copilului</h3>
          <p>Doriți să anunțați absența copilului la curs? Trimiteți un mesaj pe WhatsApp la numărul <a href="https://wa.me/40771753323" target="_blank" rel="noopener noreferrer">0771 753 323</a> și vi se va răspunde <strong>în maximum 24 de ore, de luni până vineri</strong>.</p>
          <a className="contact-text-action" href="https://wa.me/40771753323" target="_blank" rel="noopener noreferrer"><MessageSquare aria-hidden="true" /> Trimite un mesaj pe WhatsApp <ArrowUpRight aria-hidden="true" /></a>
        </div>
      </section>
    </div>

    <section className="contact-section" aria-labelledby="locations-title">
      {!showIntro && <FriendlyDoodles theme="explore" />}
      <span className="contact-eyebrow">Ne găsești în București</span>
      <h2 id="locations-title">Două sedii. Aceeași pasiune pentru predare.</h2>
      <div className="contact-locations">
        {locations.map((location, index) => <section className="contact-location" key={location.name} aria-labelledby={`location-${index}`}>
          <div className="contact-location-heading">
            <span className="contact-icon"><MapPin aria-hidden="true" /></span>
            <div><span className="contact-area">{location.area}</span><h3 id={`location-${index}`}>Sediul Pro Erudio {location.name}</h3></div>
          </div>
          <address>{location.address}</address>
          <ConsentEmbed
            title={`Google Maps — sediul Pro Erudio ${location.name}`}
            src={`https://www.google.com/maps?q=${encodeURIComponent(`Pro Erudio ${location.address}`)}&output=embed`}
            className="my-5 block h-[280px] w-full rounded-xl border-0"
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="contact-inline-heading mt-6">
            <span className="contact-icon"><Video aria-hidden="true" /></span>
            <h3>Descoperă sediul {location.name}</h3>
          </div>
          <div className="contact-location-media">
            {index === 0 ? <ConsentEmbed
              title="Prezentarea sediului Pro Erudio Coșbuc"
              loading="lazy"
              src="https://www.youtube.com/embed/LVf-xSG23KU?wmode=opaque&n38cUR4mXus&rel=0&enablejsapi=1"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            /> : <ConsentEmbed
              title="Videoclip sediul Pro Erudio Orizont"
              src="https://www.youtube.com/embed/onSvZc9-ZQw?rel=0"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />}
          </div>
          <span className="contact-media-caption">Sediul Pro Erudio {location.name}</span>
        </section>)}
      </div>
    </section>


    <footer className="contact-footer"><Globe aria-hidden="true" /><a href="/">www.proerudio.ro</a><span>Pro Erudio · School of English</span></footer>
  </article>;
}
