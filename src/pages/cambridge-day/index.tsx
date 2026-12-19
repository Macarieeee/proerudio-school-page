import { ResponsivePhoto } from '@/components/ResponsivePhoto';
import { ArticleIntroduction } from '@/components/ContentPresentation';
import ContentPageLayout from '@/components/ContentPageLayout';
import { Award, Play, MapPin, Facebook, ArrowUpRight } from 'lucide-react';

export default function Page() {
  return <ContentPageLayout bodyClass="detail-page-body bg-muted/35 py-16 md:py-24" hero={
    <section className={"desktop-page-hero page-hero relative isolate overflow-hidden bg-foreground text-background"}>
      <ResponsivePhoto variant="hero" src={"/media/cambridge-day1200.webp"} srcSet={`${import.meta.env.BASE_URL}media/cambridge-day640.webp 640w, ${import.meta.env.BASE_URL}media/cambridge-day1200.webp 1200w`} sizes="100vw" alt={""} className={"absolute inset-0 h-full w-full object-cover"} />
      <div className={"absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/65 to-foreground/20"}></div>
      <div className={"container relative mx-auto max-w-6xl px-4 py-20 md:py-24"}>
        <a className={"mb-8 inline-flex items-center gap-2 text-sm font-semibold text-background/80"} href={"/evenimente/"}>
          <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-arrow-left h-4 w-4"}>
            <path d={"m12 19-7-7 7-7"}></path>
            <path d={"M19 12H5"}></path>
          </svg>
          {"Toate evenimentele"}
        </a>
        <p className={"mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-background/75"}>
          <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-book-open h-4 w-4"}>
            <path d={"M12 7v14"}></path>
            <path d={"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}></path>
          </svg>
          {"Evenimente Pro Erudio"}
        </p>
        <h1 className={"max-w-5xl text-4xl font-bold leading-tight md:text-6xl"}>
          {"Cambridge Day"}
        </h1>
      </div>
    </section>
  }>
    <article className={"page-content structured-content content-theme-green min-w-0 rounded-2xl border bg-card p-6 shadow-sm md:p-10"}>
      <section className={"mobile-page-intro"} aria-label={"Cambridge Day"}>
        <img loading="lazy" src={"/media/cambridge-day1200.webp"} alt={"Cambridge Day"} decoding={"async"} />
        <h1>
          {"Cambridge Day"}
        </h1>
      </section>
      <ArticleIntroduction title="Ziua certificatelor Cambridge!" label="Reușite Pro Erudio" icon={Award}>
        <p>Fiecare examen Cambridge reprezintă mult mai mult decât un rezultat. În spatele fiecărui certificat se află luni de învățare, exercițiu, perseverență, emoții și dorința de a deveni mai bun.</p>
      </ArticleIntroduction>
      <p>De aceea, în fiecare an ne bucurăm să organizăm Festivitatea de Decernare a Certificatelor Cambridge – un moment special dedicat elevilor noștri și familiilor lor.</p>
      <p>Indiferent de nivelul susținut, de la Young Learners până la C2 Proficiency, fiecare elev merită să fie sărbătorit pentru parcursul său. Credem că adevărata reușită nu constă doar în certificatul primit, ci și în curajul de a accepta o provocare, în efortul depus de-a lungul întregului an și în încrederea câștigată pas cu pas.</p>
      <p>Într-o atmosferă caldă și prietenoasă, îi întâmpinăm pe elevi alături de părinți, bunici, frați și prieteni pentru a împărtăși împreună bucuria acestui moment. Festivitatea include înmânarea certificatelor Cambridge, fotografii care să păstreze amintirea acestei realizări, un mic răsfăț dulce și timp petrecut împreună cu profesorii și colegii.</p>
      <p>Pentru cei mici, este o ocazie de a trăi emoția primului certificat internațional și de a simți cât de mândri suntem de ei. Pentru elevii mai mari, este un moment de recunoaștere a muncii și dedicării lor, dar și un prilej de a privi cu încredere către următoarele obiective.</p>
      <p>Ne dorim ca fiecare elev să plece acasă nu doar cu un certificat, ci și cu sentimentul că munca, perseverența și progresul său au fost apreciate.</p>
      <p>Vă așteptăm cu drag să transformăm împreună această reușită într-o amintire frumoasă pentru întreaga familie!</p>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {[
          { label: 'Vezi videoclipul pe YouTube', href: 'https://www.youtube.com/watch?v=zE9QmqYoJJY', icon: Play },
          { label: 'Vezi locația pe Google Maps', href: 'https://www.google.com/maps/place//@44.4249048,26.0553206,13.77z?entry=ttu&g_ep=EgoyMDI2MDkxNC4wIKXMDSoASAFQAw%253D%253D', icon: MapPin },
          { label: 'Vezi postarea pe Facebook', href: 'https://www.facebook.com/media/set/?set=a.1389995725911122&type=3', icon: Facebook },
        ].map(({ label, href, icon: Icon }) => (
          <a key={href} href={href} target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-xl border bg-muted/35 p-4 font-semibold transition-colors hover:bg-muted focus-visible:ring-2">
            <Icon className="size-5 shrink-0" aria-hidden="true" />
            <span>{label}</span>
            <ArrowUpRight className="ml-auto size-4 shrink-0" aria-hidden="true" />
          </a>
        ))}
      </div>
    </article>
  </ContentPageLayout>;
}
