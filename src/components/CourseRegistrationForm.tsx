import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, BookOpen, Check, UsersRound } from 'lucide-react';
import catalog from '../../backend/registration/course-catalog.json';

type Kind = 'annual' | 'summer';
type Errors = Record<string, string>;
const endpoint = import.meta.env.BASE_URL + 'api/registration.php';
const coursesFor = (kind: Kind) => catalog.filter(course => course.kind === kind);

export function RegistrationForm({ kind }: { kind: Kind }) {
  const { search } = useLocation();
  const id = useId();
  const [course, setCourse] = useState('');
  const [group, setGroup] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const [ready, setReady] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [received, setReceived] = useState(false);
  const attempt = useRef<{ payload: string; key: string }>();
  const locked = useRef(false);
  const courseSelect = useRef<HTMLSelectElement>(null);
  const appliedLocation = useRef<string | null>(null);
  const courses = coursesFor(kind);
  const selected = courses.find(item => item.id === course);

  useEffect(() => {
    const locationKey = kind + search;
    if (appliedLocation.current === locationKey) return;
    // Keep an option chosen in the prerendered form while the bundle was loading.
    const existingChoice = appliedLocation.current === null ? courseSelect.current?.value : '';
    appliedLocation.current = locationKey;
    const params = new URLSearchParams(search);
    const requestedCourse = params.get('course');
    const choice = coursesFor(kind).find(item => item.id === (existingChoice || requestedCourse));
    setCourse(choice?.id || '');
    const requestedGroup = choice && choice.id === requestedCourse
      ? choice.groups.find(item => item.id === params.get('group'))
      : undefined;
    setGroup(requestedGroup?.id || '');
    setReady(true);
  }, [search, kind]);

  function fieldStatus(name: string) {
    return { 'aria-invalid': Boolean(errors[name]), 'aria-describedby': errors[name] ? id + name : undefined };
  }
  function error(name: string) {
    return errors[name] && <span id={id + name} className="text-sm text-destructive">{errors[name]}</span>;
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!ready || locked.current || received) return;
    const form = event.currentTarget;
    const values = new FormData(form);
    const data = Object.fromEntries(values);
    const clientErrors: Errors = {};
    for (const control of Array.from(form.elements)) {
      if ((control instanceof HTMLInputElement || control instanceof HTMLSelectElement) && !control.validity.valid) {
        clientErrors[control.name] = control.validity.valueMissing ? 'Completează acest câmp.' : 'Verifică valoarea introdusă.';
      }
    }
    const phone = String(data.phone || '');
    if (!/^\+?[\d ()-]{7,28}$/.test(phone) || !/^\d{7,15}$/.test(phone.replace(/\D/g, ''))) clientErrors.phone = 'Introdu un număr de telefon valid.';
    function showErrors(fields: Errors) {
      setErrors(fields);
      setFeedback('Verifică rubricile marcate mai jos.');
      requestAnimationFrame(() => {
        const first = form.elements.namedItem(Object.keys(fields)[0]);
        if (first instanceof HTMLElement) first.focus();
      });
    }
    if (Object.keys(clientErrors).length) { showErrors(clientErrors); return; }
    locked.current = true;
    setSending(true);
    setFeedback('');
    setErrors({});
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 15000);
    try {
      const payload = JSON.stringify({ ...data, kind, consent: values.has('consent'), rules: values.has('rules') });
      if (attempt.current?.payload !== payload) attempt.current = { payload, key: crypto.randomUUID() };
      const response = await fetch(endpoint, { method: 'POST', credentials: 'omit', headers: {
        'Content-Type': 'application/json', 'Idempotency-Key': attempt.current.key,
      }, body: payload, signal: controller.signal });
      const result = await response.json();
      if (response.ok && result.status === 'received') {
        setReceived(true);
        setFeedback('Solicitarea ta a fost înregistrată. Secretariatul te va contacta pentru confirmarea detaliilor.');
        attempt.current = undefined;
        form.reset();
        setCourse(''); setGroup('');
        window.dispatchEvent(new CustomEvent('proerudio:registration-success', { detail: { kind } }));
      } else if (response.status === 422 && result.errors) {
        showErrors(result.errors);
      } else {
        setFeedback(result.error || 'Solicitarea nu a fost confirmată. Poți reîncerca.');
      }
    } catch {
      setFeedback('Nu am primit confirmarea. Reîncearcă folosind aceleași date sau contactează secretariatul.');
    } finally {
      clearTimeout(timeout);
      locked.current = false;
      setSending(false);
    }
  }

  return <form id={kind === 'summer' ? 'vara' : 'inscriere'} action={endpoint} method="post" className="course-registration-form scroll-mt-32"
    aria-label={kind === 'summer' ? 'Înscriere la cursurile de vară' : 'Înscriere la cursuri'} aria-busy={sending} noValidate onSubmit={submit}>
    <div className="registration-welcome"><h2>{kind === 'summer' ? 'Înscriere la cursurile de vară' : 'Înscriere la cursuri'}</h2>
      <p>Trimite o solicitare pentru cursul dorit. Secretariatul va confirma grupa și locurile disponibile. Câmpurile marcate cu * sunt obligatorii.</p>
    </div>
    <noscript><p className="p-4">Pentru înscriere fără JavaScript, <Link to="/contact/">contactează secretariatul</Link>.</p></noscript>
    {!received && <>
      <fieldset disabled={sending} className="registration-section"><legend><BookOpen aria-hidden="true" size={20} /> Curs și program</legend>
        <div className="registration-grid">
          <label className="registration-field">Curs *<select name="course" ref={courseSelect} value={course} onChange={event => { setCourse(event.target.value); setGroup(''); }}
            required className="registration-input" {...fieldStatus('course')}><option value="">Alege cursul</option>{courses.map(item => <option key={item.id} value={item.id}>{item.title}</option>)}</select>{error('course')}</label>
          {selected && selected.groups.length > 0 && <label className="registration-field">Grupă sau variantă<select name="group" value={group} onChange={event => setGroup(event.target.value)}
            className="registration-input" {...fieldStatus('group')}><option value="">Stabilesc cu secretariatul</option>{selected.groups.map(item => <option key={item.id} value={item.id}>{item.label}</option>)}</select>{error('group')}</label>}
          <label className="registration-field">Sediu preferat *<select name="site" className="registration-input" required defaultValue="" {...fieldStatus('site')}>
            <option value="">Alege sediul</option>{['Coșbuc','Orizont','Online','Fără preferință'].map(site => <option key={site}>{site}</option>)}</select>{error('site')}</label>
          <label className="registration-field">Preferințe de orar sau perioadă<input name="schedule" className="registration-input" maxLength={180} {...fieldStatus('schedule')} />{error('schedule')}</label>
        </div>
      </fieldset>
      <fieldset disabled={sending} className="registration-section"><legend><UsersRound aria-hidden="true" size={20} /> Adult de contact</legend>
        <div className="registration-grid">
          <label className="registration-field">Nume și prenume *<input name="parent" autoComplete="name" className="registration-input" minLength={2} maxLength={100} required {...fieldStatus('parent')} />{error('parent')}</label>
          <label className="registration-field">Telefon *<input name="phone" type="tel" autoComplete="tel" maxLength={28} required className="registration-input" {...fieldStatus('phone')} />{error('phone')}</label>
          <label className="registration-field">E-mail *<input name="email" type="email" autoComplete="email" maxLength={254} required className="registration-input" {...fieldStatus('email')} />{error('email')}</label>
        </div>
      </fieldset>
      <fieldset disabled={sending} className="registration-section"><legend><Check aria-hidden="true" size={20} /> Confirmări</legend>
        <div className="registration-consents">
          <label className="registration-consent"><input name="consent" type="checkbox" required {...fieldStatus('consent')} /><span>Sunt de acord ca secretariatul să folosească datele mele de contact pentru a răspunde acestei solicitări. * {error('consent')}</span></label>
          <Link to="/declaratie-de-consimtamant/" target="_blank" rel="noopener noreferrer">Consultă declarația de consimțământ a centrului</Link>
          <label className="registration-consent"><input name="rules" type="checkbox" required {...fieldStatus('rules')} /><span>Am citit <Link to="/regulament-de-ordine-interioara/" target="_blank" rel="noopener noreferrer">regulamentul de funcționare</Link>. * {error('rules')}</span></label>
        </div>
      </fieldset>
      <label hidden aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      <div className="registration-footer"><button type="submit" disabled={!ready || sending}>{sending ? 'Se trimite…' : 'Trimite solicitarea'} <ArrowRight size={18} aria-hidden="true" /></button></div>
    </>}
    {feedback && <div role={received ? 'status' : 'alert'} className="rounded-xl border p-4">{feedback}</div>}
  </form>;
}

export default function CourseRegistrationForm() { return <RegistrationForm kind="annual" />; }
