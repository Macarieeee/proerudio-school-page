import { CardBackgroundPhoto, ResponsivePhoto } from '@/components/ResponsivePhoto';
import { ContentHeading } from '@/components/ContentPresentation';
import { getPageImage } from "@/lib/page-images";
import EventWelcome from '@/components/EventWelcome';
import ContentPageLayout from '@/components/ContentPageLayout';


export default function Page() {
  return <ContentPageLayout bodyClass="detail-page-body bg-muted/35 py-16 md:py-24" hero={
    <section className={"desktop-page-hero page-hero relative isolate overflow-hidden bg-foreground text-background"}>
      <ResponsivePhoto variant="hero" src={"/media/6aca9bfad25129c9731f.webp"} srcSet={`${import.meta.env.BASE_URL}media/055044822be044695d88.webp 640w, ${import.meta.env.BASE_URL}media/85dfe62aec8ddca77950.webp 1280w, ${import.meta.env.BASE_URL}media/6aca9bfad25129c9731f.webp 1920w`} sizes="100vw" alt={""} className={"absolute inset-0 h-full w-full object-cover"} />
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
          {"Atelierul de dansuri de Crăciun"}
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
          <time dateTime={"2026-01-19T21:59:02"}>
            {"19 ianuarie 2026"}
          </time>
        </p>
      </div>
    </section>
  }>
    <article className="page-content event-page event-theme-winter min-w-0 rounded-2xl border bg-card p-6 shadow-sm md:p-10 structured-content content-theme-purple">
<section className={"mobile-page-intro"} aria-label={"Atelierul de dansuri de Crăciun"}>
        <img loading="lazy" src={"/media/6aca9bfad25129c9731f.webp"} alt={"Atelierul de dansuri de Crăciun"} decoding={"async"} />
        <h1>
          {"Atelierul de dansuri de Crăciun"}
        </h1>
      </section>

<EventWelcome event="atelier-de-dansuri-de-craciun" />
<section className="event-section" id="event-content">

<p>Ho-ho-ho! <strong>Duminică, 7 decembrie 2026</strong>, spiridușii cu vârste cuprinse între <strong>5 și 11 ani</strong>, înscriși la cursurile noastre, sunt invitați la un <strong>superatelier GRATUIT</strong> la <strong><a href="https://maps.app.goo.gl/naCZdCYF6gEhfKmQ7" target="_blank" rel="noopener noreferrer">Sediul Pro Erudio Orizont</a></strong>, unde, timp de <strong>45 de minute,</strong> vor tropăi și țopăi pe ritmurile celor mai îndrăgite cântece de Crăciun, ca să aibă energie tot sezonul sărbătorilor!</p>
</section>

<section className="event-section">
<p className="event-participation">Atenție, atenție! <strong>Înscrierile se fac printr-un email la <a href="mailto:proerudio@gmail.com">proerudio@gmail.com</a> cu numele și vârsta copilului</strong>. Nu amânați înscrierea (termen limită <strong>3 decembrie</strong>), locurile <strong>sunt puține</strong> și se termină mai repede decât fursecurile lui Moș Crăciun! <strong>Orarul se va anunța joi, 4 decembrie, prin email</strong>. Atelierul se va desfășura sub îndrumarea colegei noastre <strong>Cristina Oprea</strong>, antrenor de dans sportiv, cu experiență în lucrul cu copiii.</p>
</section>

<section className="event-section">
<ContentHeading as="h2" data-heading-style="h3" id="event-activities">🕺 Ce facem la atelier?</ContentHeading>
<p>
          🎵 Învățăm <strong>coregrafii</strong> pe cântece de Crăciun, care te fac să dansezi chiar dacă nu vrei.<br />
          🎄 Ne încălzim cu <strong>mișcări atât de haioase</strong>, încât și Moșul ar vrea să facă stretching dacă nu ar fi atât de ocupat.<br />
          ✨ Ne distrăm, ne rotim, sărim, ne bâțâim și… sperăm să nu-i deranjăm pe spiridușii Moșului.
        </p>
<p>🎁 Bonus: la final, vei ști pași de dans cu care îl vei uimi pe Moșul în Ajun — cine știe, poate iei și un cadou în plus!</p>
<p className="event-participation">Vrei să vii cu un prieten de vârsta ta? Nicio problemă! Doar să nu uiți să îi rezervi loc și să îl anunți că pentru el atelierul costă 50 lei.</p>
<p>Vino cu poftă de joacă, energie și un pic de <strong>magie de Crăciun în vestimentație</strong>… restul îl aducem noi! ✨</p>
<p>Te așteptăm cu drag!</p>
<p>Echipa Pro Erudio 🎄🎅✨</p>
<p className="event-memory-link"><a href="https://www.facebook.com/media/set/?set=a.1449648989945795&amp;type=3" target="_blank" rel="noopener noreferrer">Vezi albumul din 7 decembrie 2025</a>.</p>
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
