import { Info } from 'lucide-react';
import '@/styles/optional-exam-notice.css';

export default function OptionalExamNotice() {
  return <aside className="optional-exam-notice" role="note" aria-label="Participarea la examen">
    <Info aria-hidden="true" />
    <div>
      <strong>Participarea la examen</strong>
      <p>După finalizarea cursului de limba engleză, participarea la examen este opțională. Decizia le aparține în întregime cursantului și familiei sale.</p>
    </div>
  </aside>;
}
