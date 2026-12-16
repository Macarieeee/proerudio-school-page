import { CalendarDays, Clock, Sun } from 'lucide-react';

import CourseDetailsCard from '@/components/CourseDetailsCard';
import { getPageImage } from '@/lib/page-images';

export default function PlaydayDetails() {
  return <section aria-labelledby="playday-details-title">
    <h2 id="playday-details-title">Detalii organizatorice</h2>
    <CourseDetailsCard
      className="playday-details"
      image={{ src: getPageImage('/evenimente/playday-pro-erudio/'), alt: 'Activități de joacă la Play Day' }}
      heading={<>
        <h3>Play Day</h3>
        <p>O sesiune de joacă, cântec și distracție, integral supravegheată.</p>
      </>}
      tariff={{ kind: 'custom', content: <dl className="playday-prices">
          <div><dt>Cursanți Pro Erudio</dt><dd><span>50</span> lei <small>/ 4 ore</small></dd></div>
          <div><dt>Copii care nu urmează cursurile noastre</dt><dd><span>100</span> lei <small>/ 4 ore</small></dd></div>
      </dl> }}
      facts={<ul className="course-facts-list">
          <li className="course-fact"><span className="course-fact-icon"><Clock aria-hidden="true" /></span><strong>Durata unei sesiuni</strong>4 ore</li>
          <li className="course-fact"><span className="course-fact-icon"><Sun aria-hidden="true" /></span><strong>Interval orar</strong>09:00–13:00</li>
          <li className="course-fact"><span className="course-fact-icon"><CalendarDays aria-hidden="true" /></span><strong>Când se organizează</strong>În vacanțe, conform anunțurilor de pe pagina noastră de Facebook.</li>
      </ul>}
      action={<a className="course-enroll-button" href="https://www.facebook.com/proerudio" target="_blank" rel="noopener noreferrer">Vezi programul pe Facebook</a>}
    />
  </section>;
}
