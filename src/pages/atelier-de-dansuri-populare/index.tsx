import { CardBackgroundPhoto, ResponsivePhoto } from '@/components/ResponsivePhoto';
import heroImage640w from '@/assets/optimized/04ec606182244e-640w.webp';
import heroImage1280w from '@/assets/optimized/04ec606182244e-1280w.webp';
import { ContentHeading } from '@/components/ContentPresentation';
import { Music as ContentMusicIcon, BookOpen as ContentBookOpenIcon, Wallet as ContentWalletIcon } from 'lucide-react';
import { getPageImage } from "@/lib/page-images";
import EventWelcome from '@/components/EventWelcome';
import heroImage from '@/assets/optimized/04ec606182244e-1920w.webp';
import ContentPageLayout from '@/components/ContentPageLayout';


export default function Page() {
  return <ContentPageLayout bodyClass="detail-page-body bg-muted/35 py-16 md:py-24" hero={
    <section className={"desktop-page-hero page-hero relative isolate overflow-hidden bg-foreground text-background"}>
      <ResponsivePhoto variant="hero" srcSet={`${heroImage640w} 640w, ${heroImage1280w} 1280w, ${heroImage} 1920w`} sizes="100vw" src={heroImage} alt={""} className={"absolute inset-0 h-full w-full object-cover"} />
      <div className={"absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/65 to-foreground/20"}></div>
      <div className={"container relative mx-auto max-w-6xl px-4 py-20 md:py-24"}>
        <a className={"mb-8 inline-flex items-center gap-2 text-sm font-semibold text-background/80"} href={"/articole-pro-erudio/"}>
          <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-arrow-left h-4 w-4"}>
            <path d={"m12 19-7-7 7-7"}></path>
            <path d={"M19 12H5"}></path>
          </svg>
          {"Toate articolele"}
        </a>
        <p className={"mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-background/75"}>
          <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-book-open h-4 w-4"}>
            <path d={"M12 7v14"}></path>
            <path d={"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}></path>
          </svg>
          {"Resurse Pro Erudio"}
        </p>
        <h1 className={"max-w-5xl text-4xl font-bold leading-tight md:text-6xl"}>
          {"Atelierul de dansuri populare"}
        </h1>
        <p className={"mt-6 flex items-center gap-2 text-sm text-background/80"}>
          <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-calendar-days h-4 w-4"}>
            <path d={"M8 2v4"}></path>
            <path d={"M16 2v4"}></path>
            <rect width={"18"} height={"18"} x={"3"} y={"4"} rx={"2"}></rect>
            <path d={"M3 10h18"}></path>
            <path d={"M8 14h.01"}></path>
            <path d={"M12 14h.01"}></path>
            <path d={"M16 14h.01"}></path>
            <path d={"M8 18h.01"}></path>
            <path d={"M12 18h.01"}></path>
            <path d={"M16 18h.01"}></path>
          </svg>
          <time dateTime={"2026-01-19T22:16:08"}>
            {"19 ianuarie 2026"}
          </time>
        </p>
      </div>
    </section>
  }>
    <article className="page-content event-page event-theme-blue min-w-0 rounded-2xl border bg-card p-6 shadow-sm md:p-10 structured-content content-theme-purple">
<section className={"mobile-page-intro"} aria-label={"Atelierul de dansuri populare"}>
        <img loading="lazy" src={"/media/4a72e6822eae5cc905aa.webp"} alt={"Atelierul de dansuri populare"} decoding={"async"} />
        <h1>
          {"Atelierul de dansuri populare"}
        </h1>
      </section>

<EventWelcome event="atelier-de-dansuri-populare" />
<section className="event-section" id="event-content">
<p className="content-lead">De Ziua Unirii, ne prindem de mâini și jucăm românește! Un atelier de dansuri tradiționale pentru copii, cu mișcare, joacă și voie bună.</p>
</section>

<section className="event-section">
<ContentHeading as="h2" icon={ContentMusicIcon} id="event-details">Detalii despre atelier</ContentHeading>
<dl className="event-facts">
          <div><dt>Când</dt><dd>24 ianuarie 2026</dd></div>
          <div><dt>Unde</dt><dd>Pro Erudio Orizont · <a href="https://maps.app.goo.gl/naCZdCYF6gEhfKmQ7">Vezi pe hartă</a></dd></div>
          <div><dt>Pentru cine</dt><dd>Copii de 5–12 ani, în grupe de vârste apropiate</dd></div>
          <div><dt>Ora</dt><dd>Anunțată prin e-mail la 22 ianuarie</dd></div>
        </dl>
</section>

<section className="event-section">
<ContentHeading as="h2" icon={ContentBookOpenIcon} id="event-activities">Ce facem la atelier?</ContentHeading>
<ul className="event-activity-list">
          <li>Învățăm dansuri populare românești prin demonstrații și explicații pas cu pas.</li>
          <li>Ne prindem în cerc și dansăm sincron, ținându-ne de mâini.</li>
          <li>Ne distrăm și facem mișcare pe muzică tradițională românească.</li>
          <li>Petrecem timp într-o atmosferă relaxată și prietenoasă.</li>
        </ul>
<p>Atelierul se desfășoară sub îndrumarea Cristinei Oprea, antrenor de dansuri, specializată în lucrul cu copiii.</p>
</section>

<section className="content-callout event-ticket" aria-labelledby="event-registration">
        <ContentHeading as="h2" icon={ContentWalletIcon} id="event-registration">Costuri și înscriere</ContentHeading>
        <ul><li>Gratuit pentru cursanții Pro Erudio.</li><li>50 de lei pentru copiii din exterior.</li></ul>
        <p>Înscrierea este obligatorie, iar locurile sunt limitate. Trimite numele și vârsta copilului la <a href="mailto:proerudio@gmail.com">proerudio@gmail.com</a>.</p>
        <p><strong>Termen limită:</strong> 21 ianuarie 2026.</p>
      </section>
</article>
    <section className={"mt-14 border-t pt-10"}>
      <h2 className={"mb-6 text-2xl font-bold"}>
        {"Alte articole"}
      </h2>
      <div id={":r0:"} className={"related-content-grid"}>

        <a className={"related-content-card"} href={"/evenimente/atelierul-lui-mos-craciun/"}>
          <div className="related-content-media isolate">
            <CardBackgroundPhoto src={getPageImage("/evenimente/atelierul-lui-mos-craciun/")} />
            <h3>
              {"Atelierul lui Moș Crăciun"}
            </h3>
          </div>
          <div className={"related-content-body"}>
            <span className={"related-content-badge"}>
              {"Articole"}
            </span>
            <p>{"Prezentarea atelierului de creație Atelierul lui Moș Crăciun, organizat la Pro Erudio în decembrie 2017, cu activități pe grupe de vârstă."}</p>
            <span className={"related-content-action"}>
              {"Citește articolul"}
              <span aria-hidden={"true"}>
                {"→"}
              </span>
            </span>
          </div>
        </a>
        <a className={"related-content-card"} href={"/ziua-certificatelor-cambridge/"}>
          <div className="related-content-media isolate">
            <CardBackgroundPhoto src={getPageImage("/ziua-certificatelor-cambridge/")} />
            <h3>
              {"ZIUA CERTIFICATELOR CAMBRIDGE!"}
            </h3>
          </div>
          <div className={"related-content-body"}>
            <span className={"related-content-badge"}>
              {"Articole"}
            </span>
            <p>{"Citește despre festivitatea din cadrul căreia Pro Erudio recunoaște efortul cursanților și le înmânează certificatele Cambridge English."}</p>
            <span className={"related-content-action"}>
              {"Citește articolul"}
              <span aria-hidden={"true"}>
                {"→"}
              </span>
            </span>
          </div>
        </a>
        <a className={"related-content-card"} href={"/structura-anului-scolar-2026-2027/"}>
          <div className="related-content-media isolate">
            <CardBackgroundPhoto src={getPageImage("/structura-anului-scolar-2026-2027/")} />
            <h3>
              {"Structura anului școlar 2026-2027"}
            </h3>
          </div>
          <div className={"related-content-body"}>
            <span className={"related-content-badge"}>
              {"Articole"}
            </span>
            <p>{"Consultă structura anului școlar 2026–2027 la Pro Erudio: module, vacanțe, zile libere, teste de progres și evenimente."}</p>
            <span className={"related-content-action"}>
              {"Citește articolul"}
              <span aria-hidden={"true"}>
                {"→"}
              </span>
            </span>
          </div>
        </a>
        <a className={"related-content-card"} href={"/copilul-asculta-doar-daca-tipi-mit-sau-realitate/"}>
          <div className="related-content-media isolate">
            <CardBackgroundPhoto src={getPageImage("/copilul-asculta-doar-daca-tipi-mit-sau-realitate/")} />
            <h3>
              {"Copilul ascultă doar dacă țipi. Mit sau realitate?"}
            </h3>
          </div>
          <div className={"related-content-body"}>
            <span className={"related-content-badge"}>
              {"Articole"}
            </span>
            <p>{"Un articol despre momentele în care părinții ridică vocea și despre alternative pentru comunicarea cu copiii."}</p>
            <span className={"related-content-action"}>
              {"Citește articolul"}
              <span aria-hidden={"true"}>
                {"→"}
              </span>
            </span>
          </div>
        </a>
        <a className={"related-content-card"} href={"/8-motive-sa-mi-trimit-copilul-tabara/"}>
          <div className="related-content-media isolate">
            <CardBackgroundPhoto src={getPageImage("/8-motive-sa-mi-trimit-copilul-tabara/")} />
            <h3>
              {"8 motive să-mi trimit copilul în tabără"}
            </h3>
          </div>
          <div className={"related-content-body"}>
            <span className={"related-content-badge"}>
              {"Articole"}
            </span>
            <p>{"Descoperă cum activitățile de tabără le oferă copiilor ocazia să devină mai autonomi, să își facă prieteni și să încerce lucruri noi."}</p>
            <span className={"related-content-action"}>
              {"Citește articolul"}
              <span aria-hidden={"true"}>
                {"→"}
              </span>
            </span>
          </div>
        </a>
      </div>
    </section>
  </ContentPageLayout>;
}
