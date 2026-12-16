import { ArticleIntroduction, ContentHeading } from '@/components/ContentPresentation';
import { BookOpen as ContentBookOpenIcon, CalendarDays as ContentCalendarDaysIcon } from 'lucide-react';
import ContentPageLayout from '@/components/ContentPageLayout';

// Content imported from https://www.proerudio.ro/declaratie-de-consimtamant/ on 2026-12-16.
export default function Page() {
  return <ContentPageLayout bodyClass="detail-page-body bg-muted/35 py-16 md:py-24" hero={
    <section className="desktop-page-hero page-hero relative overflow-hidden bg-foreground text-background">
      <div className="container relative mx-auto max-w-6xl px-4 py-16 md:py-20">
        <h1 className="max-w-4xl text-4xl font-bold md:text-5xl">{"Declaraţie de consimţământ"}</h1>
      </div>
    </section>
  }>
    <article className="page-content min-w-0 rounded-2xl border bg-card p-6 shadow-sm md:p-10 structured-content content-theme-blue">
      <section className="mobile-page-intro mobile-page-intro-no-image"><h1>{"Declaraţie de consimţământ"}</h1></section>

<ArticleIntroduction title={"Declaraţie de consimţământ"} label={"Idei și povești Pro Erudio"} icon={ContentBookOpenIcon}><p>{"Declar prin aceasta că sunt de acord cu participarea copilului meu/minorului aflat sub tutela mea la cursurile organizate de Centrul Pro Erudio SRL. Îmi exprim în mod expres și neechivoc acordul privind prelucrarea următoarelor date cu caracter personal ale Minorului aflat sub tutela mea: nume și prenume, vârstă, școala de proveniență, de către Organizator pe întreaga durată a desfășurării cursurilor."}</p></ArticleIntroduction>
<p>{"Totodată, sunt de acord ca societatea Centrul Pro Erudio SRL "}<strong>{"cu sediul in Bd. George Cosbuc, nr. 69, Sector 5"}</strong>
{", București, România, să fie autorizată să proceseze datele mele personale introduse în formularul de înregistrare client, precum și datele care sunt colectate în cadrul tranzacțiilor comerciale cu Centrul Pro Erudio SRL, în următoarele scopuri: furnizarea de informații prin intermediul e-mail-ului, SMS-ului, telefonului, platformelor de social media referitoare la campaniile de marketing, oferte speciale, evenimente și/ sau alte forme de publicitate, precum și contactarea în vederea desfășurării de sondaje de opinie a clienților."}</p>
<p>{"Consimțământul în ceea ce privește prelucrarea datelor cu caracter personal, precum și furnizarea datelor menționate mai sus sunt voluntare. Acest consimțământ poate fi revocat în orice moment, cu efect ulterior printr-o notificare gratuită către Centrul Pro Erudio SRL. Notificarea de revocare a consimțământului poate fi realizată prin orice canal: verbal sau scris (e-mail către "}<a href={"mailto:office@proerudio.ro"}>{"office@proerudio.ro"}</a>{"). Vă rugăm să aveți în vedere faptul că revocarea consimțământului nu afectează legalitatea utilizarii datelor înainte de retragerea consimțământului (notificarea nu are impact retroactiv)."}</p>

<ContentHeading as="h2" icon={ContentCalendarDaysIcon}>{"Vă mulțumim pentru colaborare!"}</ContentHeading>
<ContentHeading as="h2" icon={ContentBookOpenIcon}>{"PRO ERUDIO SCHOOL OF ENGLISH"}</ContentHeading>

    </article>
  </ContentPageLayout>;
}
