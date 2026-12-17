import { ArrowDown, ArrowLeft, ArrowUpRight, ChevronDown } from 'lucide-react';
import ContentPageLayout from '@/components/ContentPageLayout';
import { ResponsivePhoto } from '@/components/ResponsivePhoto';
import { getPageImage } from '@/lib/page-images';
import '@/styles/english-summer-directory.css';

const directoryPath = '/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/';
const initialCourseCount = 6;

const courses = [
  {
    href: "/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/puppet-theatre-copii-4-6-ani/",
    title: "Puppet Theatre",
    age: "6–8 ani",
    description: "Copiii inventează dialoguri și interpretează roluri cu marionete, exersând limba engleză prin povești și joc.",
  },
  {
    href: "/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/storytime-copii-4-7-ani/",
    title: "Storytime!",
    age: "4–7 ani",
    description: "La Storytime!, copiii de 4–7 ani descoperă engleza prin povești, dialoguri, cântece și jocuri de rol.",
  },
  {
    href: "/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/storytime-copii-8-11-ani/",
    title: "Storytime!",
    age: "8–11 ani",
    description: "Copiii de 8–11 ani citesc și ascultă povești, interpretează roluri și exersează comunicarea în engleză.",
  },
  {
    href: "/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/be-dramatic-copii-9-12-ani/",
    title: "Be DRAMAtic!",
    age: "9–12 ani",
    description: "La Be DRAMAtic!, copiii adaptează texte pentru scenă, improvizează și exersează pronunția și intonația în engleză.",
  },
  {
    href: "/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/english-through-songs-copii-9-12-ani/",
    title: "English through Songs",
    age: "9–12 ani",
    description: "La English through Songs, copiii folosesc cântecele pentru a exersa vocabularul, pronunția și înțelegerea limbii engleze.",
  },
  {
    href: "/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/english-over-a-glass-of-lemonade-copii-13-18-ani/",
    title: "Find Your Voice",
    age: "13–18 ani",
    description: "Curs de vară în care adolescenții exersează comunicarea spontană, argumentarea și susținerea ideilor în limba engleză.",
  },
  {
    href: "/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/cinematics-copii-13-18-ani/",
    title: "Cinematics",
    age: "13–18 ani",
    description: "Explorează lumea filmului în limba engleză la cursul Cinematics: istoria cinematografiei, genuri de film și discuții despre adaptări.",
  },
  {
    href: "/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/british-games-cursuri-intensive-de-vara/",
    title: "British Games – cursuri intensive de vară",
    description: "Învață jocuri populare din Marea Britanie și exersează limba engleză prin activități în echipă și jocuri de mișcare.",
  },
  {
    href: "/animal-kingdom/",
    title: "Animal Kingdom",
    description: "Animal Kingdom este un curs de engleză pentru copii, cu jocuri, prezentări și provocări despre animale și habitatele lor.",
  },
  {
    href: "/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/dig-into-reading/",
    title: "Dig into Reading",
    description: "Descoperă clubul de lectură de vară, cu texte, discuții și activități pentru copiii care vor să citească în limba engleză.",
  },
  {
    href: "/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/a-world-of-words-2/",
    title: "A World Of Words 2",
    description: "Explorează cursul de vară despre transmiterea mesajelor, exprimarea intențiilor și comunicarea verbală și nonverbală în engleză.",
  },
  {
    href: "/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/head-for-exams-copii-13-18-ani/",
    title: "Head for Exams",
    age: "13–18 ani",
    description: "Un curs de vară pentru adolescenți care vor să își consolideze engleza și să se pregătească pentru un examen de limbă.",
  },
  {
    href: "/be-your-own-kind-of-beautiful/",
    title: "Be your own kind of beautiful!",
    description: "Un curs care îi invită pe copii să reflecteze la percepția frumuseții, la felul în care se văd și la încrederea în sine.",
  },
  {
    href: "/love-gaming-learn-english/",
    title: "LOVE GAMING? Learn English!",
    description: "Un curs de vară pentru copii pasionați de jocuri video, în care experiențele din joc devin subiecte de conversație în engleză.",
  },
  {
    href: "/english-summer-courses/",
    title: "English Summer Courses",
    description: "Află cum cursurile de engleză din vacanță îi ajută pe copii să exerseze limba și să se pregătească pentru anul școlar următor.",
  },
  {
    href: "/tomorrows-leaders/",
    title: "Tomorrow’s Leaders",
    description: "Află cum programul Tomorrow’s Leaders îi ajută pe copii să își exerseze inițiativa, comunicarea și lucrul în echipă.",
  },
  {
    href: "/summer-school-perfect-fit/",
    title: "Summer School PERFECT FIT",
    description: "Descoperă programul de vară în care copiii își exersează engleza și învață alături de colegi prin activități de grup.",
  },
  {
    href: "/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/happy-confident-me/",
    title: "Happy Confident Me",
    description: "Un curs de vară în care copiii explorează încrederea în sine, empatia și lucrul în echipă prin activități în limba engleză.",
  },
  {
    href: "/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/a-world-of-words/",
    title: "A World Of Words",
    description: "Un curs de vară în care copiii își dezvoltă exprimarea verbală și învață să comunice mai clar în limba engleză.",
  },
  {
    href: "/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/english-summer-boost/",
    title: "ENGLISH SUMMER BOOST – Pregătire pentru examenele Cambridge",
    description: "Află cum poți folosi vacanța pentru a exersa engleza și a te pregăti pentru examenele Cambridge English.",
  },
  {
    href: "/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/calatorie-in-pasi-de-dans/",
    title: "Călătorie în jurul lumii în pași de dans!",
    description: "Copiii descoperă lumi și tradiții diferite prin dans, muzică și activități de vară la Pro Erudio.",
  },
];

const courseDetails = [
  {
    href: "/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/puppet-theatre-copii-4-6-ani/",
    title: "Puppet Theatre",
    description: "Copiii de 6–8 ani inventează povești și le joacă în engleză cu marionete. Vorbind printr-un personaj, chiar și copiii mai timizi pot prinde curaj să se exprime. Cântecele, poeziile și poveștile îi ajută să improvizeze și să răspundă la situații neașteptate.",
  },
  {
    href: "/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/storytime-copii-4-7-ani/",
    title: "Storytime!",
    description: "În grupele de 4–7 și 8–11 ani, copiii ascultă și spun povești în engleză. Învață vocabularul pornind de la personajele și întâmplările din povești, apoi îl folosesc în dialoguri ghidate și cântece.",
  },
  {
    href: "/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/dig-into-reading/",
    title: "Dig into Reading",
    description: "La clubul de lectură, copiii descoperă în engleză aventurile personajelor din cărți și discută despre ce au citit.",
  },
  {
    href: "/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/be-dramatic-copii-9-12-ani/",
    title: "Be DRAMAtic!",
    description: "Copiii pornesc de la situații pe care le cunosc și le transformă în scene. Joacă roluri, improvizează și exersează intonația în engleză.",
  },
  {
    href: "/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/english-through-songs-copii-9-12-ani/",
    title: "English through Songs",
    description: "Copiii de 9–12 ani pregătesc un festival de muzică în engleză. Cântecele îi ajută să exerseze vocabularul tematic și să descopere structuri gramaticale în context.",
  },
];

export default function Page() {
  const hero = (
    <section className="desktop-page-hero english-summer-hero" aria-labelledby="english-summer-title">
      <ResponsivePhoto
        variant="hero"
        className="english-summer-hero-photo"
        src={getPageImage(directoryPath)}
        sizes="(min-width: 768px) 65vw, 100vw"
        alt=""
      />
      <div className="english-summer-hero-copy">
        <a className="english-summer-back" href="/cursuri-de-vara/">
          <ArrowLeft size={16} aria-hidden="true" />
          Toate cursurile de vară
        </a>
        <h1 id="english-summer-title">Cursuri de vară în limba engleză</h1>
        <p>Povești, teatru, muzică și conversație în engleză, pentru copii și adolescenți.</p>
        <a className="english-summer-cta" href="#cursuri">
          Explorează cursurile
          <ArrowDown size={18} aria-hidden="true" />
        </a>
      </div>
    </section>
  );

  return (
    <ContentPageLayout hero={hero} bodyClass="detail-page-body english-summer-body">
      <article className="english-summer-directory">
        <section id="cursuri" aria-labelledby="english-summer-courses-title">
          <div className="english-summer-intro">
            <h2 id="english-summer-courses-title">Alege un curs pentru vacanță</h2>
            <p>Descoperă cursurile după vârstă și după activitățile care îi plac copilului tău.</p>
          </div>
          <div className="related-content-grid english-summer-grid" id="card-grid-0">
            {courses.map(({ href, title, age, description }, index) => (
              <a className="related-content-card english-summer-card" href={href} key={href} hidden={index >= initialCourseCount}>
                <div className="english-summer-card-photo">
                  <ResponsivePhoto
                    variant="card"
                    src={getPageImage(href)}
                    sizes="(min-width: 1280px) 300px, (min-width: 640px) 42vw, calc(100vw - 40px)"
                    alt=""
                  />
                </div>
                <div className="english-summer-card-copy">
                  {age && <span className="english-summer-age">{age}</span>}
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <span className="english-summer-card-action" aria-hidden="true">
                    Vezi cursul <ArrowUpRight size={17} />
                  </span>
                </div>
              </a>
            ))}
          </div>
          <div className="card-grid-more">
            <button type="button" className="grid-more-button" aria-controls="card-grid-0" aria-expanded="false" data-expand-card-grid>
              Vezi mai multe cursuri <ChevronDown size={18} aria-hidden="true" />
            </button>
          </div>
        </section>

        <section className="english-summer-method" aria-labelledby="english-summer-method-title">
          <h2 id="english-summer-method-title">Cum decurge o lecție de vară?</h2>
          <p>
            Pentru copiii de 4–7 ani și pentru cei aflați la început (A1–A2), lecțiile sunt interactive și jucăușe.
            Un prim contact plăcut cu engleza îi ajută să învețe mai ușor pe măsură ce noțiunile devin mai complexe.
          </p>
          <ol>
            <li><strong>Cuvinte noi.</strong> Profesorul introduce vocabularul cu imagini, obiecte, cântece și cartonașe.</li>
            <li><strong>Exersare prin joc.</strong> Copiii fixează cuvintele prin povești, fișe, jocuri și activități în grupuri mici sau în perechi.</li>
            <li><strong>Conversație și recapitulare.</strong> Copiii folosesc cuvintele în jocuri de rol. La final, profesorul recapitulează și adaptează lecția următoare în funcție de ce a observat.</li>
          </ol>
          <details className="english-summer-details">
            <summary>Mai multe despre povești, teatru, lectură și muzică</summary>
            {courseDetails.map(({ href, title, description }) => (
              <div key={href}>
                <h3><a href={href}>{title}</a></h3>
                <p>{description}</p>
              </div>
            ))}
          </details>
        </section>

        <section className="english-summer-programs" aria-labelledby="english-summer-programs-title">
          <h2 id="english-summer-programs-title">Programe Pro Erudio</h2>
          <p>
            Descoperă programul <a href="/summer-fun-with-my-favourite-teacher/">Summer Fun with My Favourite Teacher</a>.
            Dacă ai mai urmat cursuri la Pro Erudio, poți consulta și condițiile programului{' '}
            <a href="/da-valoare-diplomelor-tale/">Dă valoare diplomelor tale</a>.
          </p>
        </section>
      </article>
    </ContentPageLayout>
  );
}
