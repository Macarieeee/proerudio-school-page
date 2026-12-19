import { ResponsivePhoto } from '@/components/ResponsivePhoto';
import { ArticleIntroduction } from '@/components/ContentPresentation';
import ContentPageLayout from '@/components/ContentPageLayout';
import { Gift } from 'lucide-react';

export default function Page() {
  return <ContentPageLayout bodyClass="detail-page-body bg-muted/35 py-16 md:py-24" hero={
    <section className={"desktop-page-hero page-hero relative isolate overflow-hidden bg-foreground text-background"}>
      <ResponsivePhoto variant="hero" src={"/media/atelierul-lui-mos-nicolae1200.webp"} srcSet={`${import.meta.env.BASE_URL}media/atelierul-lui-mos-nicolae640.webp 640w, ${import.meta.env.BASE_URL}media/atelierul-lui-mos-nicolae1200.webp 1200w`} sizes="100vw" alt={""} className={"absolute inset-0 h-full w-full object-cover"} />
      <div className={"absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/65 to-foreground/20"}></div>
      <div className={"container relative mx-auto max-w-6xl px-4 py-20 md:py-24"}>
        <a className={"mb-8 inline-flex items-center gap-2 text-sm font-semibold text-background/80"} href={"/"}>
          <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-arrow-left h-4 w-4"}>
            <path d={"m12 19-7-7 7-7"}></path>
            <path d={"M19 12H5"}></path>
          </svg>
          {"Pagina principală"}
        </a>
        <p className={"mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-background/75"}>
          <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-book-open h-4 w-4"}>
            <path d={"M12 7v14"}></path>
            <path d={"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}></path>
          </svg>
          {"Evenimente Pro Erudio"}
        </p>
        <h1 className={"max-w-5xl text-4xl font-bold leading-tight md:text-6xl"}>
          {"Atelierul lui Moș Nicolae"}
        </h1>
      </div>
    </section>
  }>
    <article className={"page-content structured-content content-theme-green min-w-0 rounded-2xl border bg-card p-6 shadow-sm md:p-10"}>
      <section className={"mobile-page-intro"} aria-label={"Atelierul lui Moș Nicolae"}>
        <img loading="lazy" src={"/media/atelierul-lui-mos-nicolae1200.webp"} alt={"Atelierul lui Moș Nicolae"} decoding={"async"} />
        <h1>
          {"Atelierul lui Moș Nicolae"}
        </h1>
      </section>
      <ArticleIntroduction title="Moș Nicolae aduce surprize în ghetuțe la Pro Erudio!" label="Atelier de dans" icon={Gift}>
        <p>Anul acesta, Moș Nicolae a pregătit o surpriză specială pentru micii noștri spiriduși! Și pentru că știe cât de mult le place copiilor să se miște, să danseze și să se distreze, s-a gândit să le ofere un cadou plin de energie, muzică și voie bună!</p>
      </ArticleIntroduction>
      <p><strong>Cadoul lui Moș Nicolae? Un atelier de dans GRATUIT pentru cursanții Pro Erudio!</strong></p>
      <p>Pe 5 decembrie 2027, îi invităm pe copiii cu vârste între 5 și 11 ani, înscriși la cursurile Pro Erudio, la un atelier special de dans, organizat la Sediul Pro Erudio Orizont. Grupele se formează, ținând cont de vârste, începând cu ora 10.00.</p>
      <p>Timp de 50 de minute, cei mici vor descoperi că Moș Nicolae nu aduce doar dulciuri în ghetuțe, ci și momente de bucurie, prietenie și distracție pe ritmuri vesele!</p>
      <h2>Informații despre atelier</h2>
      <ul>
        <li>Data: 5 decembrie 2027</li>
        <li>Ora: Începând cu ora 10.00</li>
        <li>Locația: Sediul Pro Erudio Orizont</li>
        <li>Vârsta participanților: 5–11 ani</li>
        <li>Durata atelierului: 50 de minute</li>
        <li>Coordonator: Cristina Oprea – antrenor de dans sportiv</li>
        <li>Participare: GRATUITĂ pentru cursanții Pro Erudio</li>
      </ul>
      <h2>Ce a pregătit Moș Nicolae pentru micii dansatori?</h2>
      <ul>
        <li>Pași de dans și coregrafii vesele, pe melodii care te fac să te miști fără să stai pe gânduri!</li>
        <li>Jocuri de mișcare și provocări amuzante, numai bune pentru spiridușii plini de energie!</li>
        <li>Distracție cât cuprinde, cu sărituri, piruete și multă voie bună!</li>
      </ul>
      <p>Iar pentru ca surpriza să fie completă, atelierul va fi coordonat de Cristina Oprea, antrenor de dans sportiv, cu experiență în lucrul cu copiii.</p>
      <h2>Cum primești cadoul de la Moș Nicolae?</h2>
      <p>Trimite un email la <a href="mailto:proerudio@gmail.com">proerudio@gmail.com</a>, cu numele și vârsta copilului, până pe 2 decembrie.</p>
      <p>Locurile sunt limitate, așa că grăbește-te! Moș Nicolae are multe ghetuțe de umplut, dar numai câteva locuri la atelier!</p>
      <p>Orarul atelierului va fi comunicat pe 3 decembrie, prin email.</p>
      <p><a href="mailto:proerudio@gmail.com?subject=Atelier%20Mo%C8%99%20Nicolae">Înscrie-te la atelier</a></p>
      <p>Termen limită pentru înscrieri: 2 decembrie</p>
      <h2>Vrei să împarți bucuria cu un prieten?</h2>
      <p>Moș Nicolae adoră surprizele împărtășite! Poți invita și un prieten de vârsta ta, chiar dacă nu este înscris la Pro Erudio. Pentru acesta, participarea costă 50 lei, iar rezervarea locului se face tot prin email.</p>
      <ul>
        <li>Cursanții Pro Erudio: participare GRATUITĂ</li>
        <li>Prietenii care nu sunt înscriși la Pro Erudio: 50 lei / participant</li>
      </ul>
      <h2>Și încă ceva!</h2>
      <p>Vino cu încălțăminte comodă, chef de dans și, de ce nu, cu un mic detaliu vestimentar inspirat de sărbătorile de iarnă!</p>
      <p>Te așteptăm cu drag să descoperim împreună cel mai util cadou de Moș Nicolae întrucât anul acesta Moș Nicolae nu pune doar dulciuri în ghetuțe… pune și ritm în piciorușe!</p>
    </article>
  </ContentPageLayout>;
}
