import { useId, useRef, useState, type KeyboardEvent } from 'react';
import { ArrowRight, CalendarDays, Clock, Users, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useIsMobile } from '@/hooks/use-mobile';
import { getPageImage } from '@/lib/page-images';
import '@/styles/german-course-options.css';

const options = [
  {
    age: '5–7 ani', level: 'Pre-A1', duration: '60 de minute', lesson: '55 de minute de curs și 5 minute de pauză',
    frequency: 'Două ședințe pe săptămână', price: 65,
    tagline: 'Descoperim germana prin joc și explorare.',
    description: 'Poveștile, cântecele, audiția și repetiția îi ajută pe cei mici să se familiarizeze cu sunetele și cuvintele limbii germane. Pornim de la lucruri cunoscute și îndrăgite — jucării, animale, familie și activități cotidiene — și încurajăm exprimarea prin joc și mișcare.',
  },
  {
    age: '8–11 ani', level: 'A1–A2', duration: '90 de minute', lesson: '85 de minute de curs și 5 minute de pauză',
    frequency: 'Două ședințe pe săptămână', price: 85,
    tagline: 'Construim bazele comunicării, pas cu pas.',
    description: 'Antrenăm toate cele patru abilități: ascultarea, vorbirea, citirea și scrierea. Prin jocuri, dialoguri și exerciții interactive, copiii își îmbogățesc vocabularul și exersează folosirea limbii germane în situații familiare.',
  },
  {
    age: '12–17 ani', level: 'A1–B1', duration: '120 de minute', lesson: '',
    frequency: 'O ședință pe săptămână', price: 130,
    tagline: 'Învățăm să comunicăm cu mai multă încredere.',
    description: 'Adaptăm temele și activitățile la interesele adolescenților, îmbinând exprimarea orală și scrisă cu înțelegerea textelor și a mesajelor audiate. Încurajăm participarea, formularea propriilor idei și utilizarea practică a noțiunilor învățate.',
  },
];

export default function GermanCourseOptions() {
  const id = useId();
  const isMobile = useIsMobile();
  const [selected, setSelected] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const next = event.key === 'ArrowRight' ? (index + 1) % options.length
      : event.key === 'ArrowLeft' ? (index + options.length - 1) % options.length
      : event.key === 'Home' ? 0 : event.key === 'End' ? options.length - 1 : undefined;
    if (next === undefined) return;
    event.preventDefault();
    setSelected(next);
    tabs.current[next]?.focus();
  };

  return <section className="german-course-options" aria-labelledby={`${id}-title`}>
    <div className="german-options-intro">
      <img src={getPageImage('/alte-cursuri-pentru-copii/cursuri-de-limba-germana-pentru-copii-si-adolescenti/')} alt="" loading="lazy" />
      <div>
        <span className="german-options-eyebrow">Wieso nicht? · Limba germană</span>
        <h2 id={`${id}-title`}>Alege grupa potrivită</h2>
        <p>Trei grupe de vârstă, un parcurs adaptat fiecărei etape.</p>
      </div>
    </div>
    <div className="german-options-common">
      <span><Users aria-hidden="true" /> Maximum 9 cursanți în grupă</span>
      <span><MapPin aria-hidden="true" /> La sediu și online</span>
    </div>
    {isMobile && <div className="german-options-tabs" role="tablist" aria-label="Alege grupa de vârstă">
      {options.map((option, index) => <button key={option.age} ref={node => { tabs.current[index] = node; }}
        type="button" role="tab" id={`${id}-tab-${index}`} aria-controls={`${id}-panel-${index}`}
        aria-selected={selected === index} tabIndex={selected === index ? 0 : -1}
        onClick={() => setSelected(index)} onKeyDown={event => onKeyDown(event, index)}>{option.age}</button>)}
    </div>}
    <div className="german-options-grid">
      {options.map((option, index) => <section key={option.age} id={`${id}-panel-${index}`}
        className="german-option" hidden={isMobile && selected !== index}
        role={isMobile ? 'tabpanel' : undefined} aria-labelledby={isMobile ? `${id}-tab-${index}` : `${id}-age-${index}`}
        tabIndex={isMobile ? 0 : undefined}>
        <header className="german-option-heading">
          <span className="german-option-name">Wieso nicht? {index + 1}</span>
          <h3 id={`${id}-age-${index}`}>{option.age}</h3>
          <span className="german-option-level">Nivel {option.level}</span>
        </header>
        <div className="german-option-body">
          <p className="german-option-tagline">{option.tagline}</p>
          <dl className="german-option-facts">
            <div><dt><Clock aria-hidden="true" /> Durata unei ședințe</dt><dd>{option.duration}{option.lesson && <small>{option.lesson}</small>}</dd></div>
            <div><dt><CalendarDays aria-hidden="true" /> Frecvență</dt><dd>{option.frequency}</dd></div>
          </dl>
          <details className="german-option-description"><summary>Cum învățăm</summary><p>{option.description}</p></details>
        </div>
        <div className="german-option-footer">
          <p>Tarif: <strong>{option.price} Lei</strong> / ședință</p>
          <Link to="/inscriere-cursuri-pro-erudio/" aria-label={`Înscrie-te la Wieso nicht? ${index + 1}, ${option.age}`}>Înscrie-te <ArrowRight aria-hidden="true" /></Link>
        </div>
      </section>)}
    </div>
  </section>;
}
