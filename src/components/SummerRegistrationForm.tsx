import { useRef, useState, type FormEvent } from 'react';
import { ArrowRight, BookOpen, Check, UserRound, UsersRound } from 'lucide-react';
import options from '@/data/summer-registration.json';

const endpoint = 'https://www.proerudio.ro/wp-json/contact-form-7/v1/contact-forms/13062/feedback';
type Feedback = { status?: string; message?: string; invalid_fields?: { field: string; message: string }[] };

export default function SummerRegistrationForm() {
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const locked = useRef(false);
  const statusRef = useRef<HTMLDivElement>(null);
  const errors = Object.fromEntries((feedback?.invalid_fields || []).map(field => [field.field, field.message]));

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (locked.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    locked.current = true;
    setSending(true);
    setFeedback(null);
    try {
      const response = await fetch(endpoint, { method: 'POST', body: data, signal: AbortSignal.timeout(30000) });
      if (!response.ok) throw new Error('Submission failed');
      const result: Feedback = await response.json();
      if (result.status === 'mail_sent') {
        setFeedback({ status: 'mail_sent', message: 'Înscrierea a fost trimisă cu succes. Echipa Pro Erudio vă va contacta pentru detalii.' });
        form.reset();
      } else {
        setFeedback({ ...result, message: result.message || 'Înscrierea nu a putut fi trimisă. Verificați datele și încercați din nou.' });
      }
    } catch {
      setFeedback({ status: 'error', message: 'Nu am putut confirma trimiterea înscrierii. Datele au rămas completate. Verificați conexiunea și încercați din nou.' });
    } finally {
      locked.current = false;
      setSending(false);
      requestAnimationFrame(() => statusRef.current?.focus());
    }
  }

  function field(name: string, label: string, type = 'text', required = true, autoComplete?: string) {
    return <label className="registration-field" key={name}>
      {label}{required && ' *'}
      <input className="registration-input" name={name} type={type} required={required} maxLength={400}
        autoComplete={autoComplete} aria-invalid={Boolean(errors[name])} aria-describedby={errors[name] ? `${name}-error` : undefined} />
      {errors[name] && <span id={`${name}-error`} className="text-sm text-destructive">{errors[name]}</span>}
    </label>;
  }

  function select(name: keyof typeof options, label: string, required = false) {
    return <label className="registration-field">
      {label}{required && ' *'}
      <select className="registration-input" name={name} defaultValue="" required={required}>
        <option value="">Alege o opțiune</option>
        {options[name].map(option => <option key={option} value={option}>{option}</option>)}
      </select>
    </label>;
  }

  return <form className="course-registration-form" aria-label="Înscriere la cursurile de vară" onSubmit={submit} aria-busy={sending}>
    <div className="registration-welcome">
      <span className="registration-eyebrow"><BookOpen size={16} aria-hidden="true" /> O VARĂ PLINĂ DE DESCOPERIRI</span>
      <h3>Înscriere la cursurile de vară</h3>
      <p>Completează datele de mai jos. Câmpurile marcate cu * sunt obligatorii.</p>
    </div>
    <input type="hidden" name="_wpcf7" value="13062" />
    <input type="hidden" name="_wpcf7_version" value="6.1.7" />
    <input type="hidden" name="_wpcf7_locale" value="en_US" />
    <input type="hidden" name="_wpcf7_unit_tag" value="wpcf7-f13062-p12055-o1" />
    <input type="hidden" name="_wpcf7_container_post" value="12055" />
    <fieldset disabled={sending} className="registration-section">
      <legend><BookOpen size={20} aria-hidden="true" /> Cursul și programul</legend>
      <div className="registration-grid">
        {select('menu-792', 'Sediul preferat', true)}
        {select('menu-791', 'Cursul ales', true)}
        {field('text-594', 'Perioadele în care copilul este disponibil', 'text', false)}
        {select('menu-793', 'Momentul zilei preferat')}
      </div>
    </fieldset>
    <fieldset disabled={sending} className="registration-section">
      <legend><UserRound size={20} aria-hidden="true" /> Date despre cursant</legend>
      <div className="registration-grid">
        {field('your-name', 'Numele și prenumele copilului')}
        {field('your-birth', 'Data nașterii', 'date')}
        {field('your-class', 'Clasa / grupa')}
        {field('your-scoala', 'Școala / grădinița')}
      </div>
    </fieldset>
    <fieldset disabled={sending} className="registration-section">
      <legend><UsersRound size={20} aria-hidden="true" /> Date despre părinte</legend>
      <div className="registration-grid">
        {field('your-parent', 'Numele și prenumele părintelui', 'text', true, 'name')}
        {field('your-phone', 'Telefon', 'tel', true, 'tel')}
        {field('your-email', 'Email', 'email', true, 'email')}
        {field('your-preferinta', 'Preferințe privind orarul cursului')}
      </div>
    </fieldset>
    <fieldset disabled={sending} className="registration-section">
      <legend><Check size={20} aria-hidden="true" /> Ultimele detalii</legend>
      {select('menu-research', 'Cum ați aflat de cursurile noastre?')}
      <div className="registration-consents">
        <label className="registration-consent"><input type="checkbox" name="acceptance-569" value="1" required />
          <span>Am citit <a href="/declaratie-de-consimtamant/" target="_blank" rel="noopener noreferrer">declarația de consimțământ</a> și sunt de acord cu prelucrarea datelor personale în scopurile descrise. *</span>
        </label>
        <label className="registration-consent"><input type="checkbox" name="acceptance-570" value="1" required />
          <span>Am citit și sunt de acord cu <a href="/regulament-de-ordine-interioara/" target="_blank" rel="noopener noreferrer">regulamentul de funcționare</a>. *</span>
        </label>
      </div>
    </fieldset>
    {feedback && <div ref={statusRef} tabIndex={-1} role={feedback.status === 'mail_sent' ? 'status' : 'alert'} className={`rounded-xl border p-4 ${feedback.status === 'mail_sent' ? 'border-green-600 bg-green-50 text-green-900' : 'border-destructive text-destructive'}`}>{feedback.message}</div>}
    <div className="registration-footer">
      <span>Te așteptăm la Pro Erudio!</span>
      <button type="submit" disabled={sending}>{sending ? 'Se trimite…' : 'Trimite înscrierea'} <ArrowRight size={18} aria-hidden="true" /></button>
    </div>
  </form>;
}
