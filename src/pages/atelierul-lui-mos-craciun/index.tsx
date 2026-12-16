import { ResponsivePhoto } from '@/components/ResponsivePhoto';
import '@/styles/content-presentation.css';
import EventWelcome from '@/components/EventWelcome';
import ContentPageLayout from '@/components/ContentPageLayout';


export default function Page() {
  return <ContentPageLayout bodyClass="detail-page-body bg-muted/35 py-16 md:py-24" hero={
    <section className={"desktop-page-hero page-hero relative isolate overflow-hidden bg-foreground text-background"}>
      <ResponsivePhoto variant="hero" src={"/media/064805e2548c403d40ff.webp"} srcSet={`${import.meta.env.BASE_URL}media/5943ed06c63a3687bfa5.webp 640w, ${import.meta.env.BASE_URL}media/064805e2548c403d40ff.webp 1200w`} sizes="100vw" alt={""} className={"absolute inset-0 h-full w-full object-cover"} />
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
          {"Atelierul lui Moș Crăciun"}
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
          <time dateTime={"2017-11-18T15:36:34"}>
            {"18 noiembrie 2017"}
          </time>
        </p>
      </div>
    </section>
  }>
    <article className="page-content event-page event-theme-winter min-w-0 rounded-2xl border bg-card p-6 shadow-sm md:p-10 structured-content content-theme-green">
<span id="post-9781" aria-hidden="true" />
<section className={"mobile-page-intro"} aria-label={"Atelierul lui Moș Crăciun"}>
        <img loading="lazy" src={"/media/064805e2548c403d40ff.webp"} alt={"Atelierul lui Moș Crăciun"} decoding={"async"} />
        <h1>
          {"Atelierul lui Moș Crăciun"}
        </h1>
      </section>

<header>
            <div>
              <div>
                <div>
                  <div></div>
                  <div></div>
                </div>
              </div>
              <div>
                <div>
                  <div>
                    <div>

                    </div>
                  </div>
                </div>
              </div>
            </div>
          </header>

<EventWelcome event="atelierul-lui-mos-craciun" />
<section className="event-section" id="event-content">
<p className="event-partners">
                                  <span>
                                    {"Sezonul sărbătorilor se apropie cu pași grăbiți. Așa cum v-am obișnuit, luna decembrie este luna cadourilor și la Pro Erudio. Astfel, îi invităm pe copii "}
                                    <strong>
                                      {"sâmbătă, 9 decembrie"}
                                    </strong>
                                    <strong>
                                      {","}
                                    </strong>
                                    {" la un atelier de creație "}
                                    <strong>
                                      {"Atelierul lui Moș Crăciun"}
                                    </strong>
                                    {", începând cu ora 9.00. Atelierele arts and crafts sunt organizate în colaborare cu "}
                                    <img alt="Pui de Om" loading="lazy" decoding={"async"} src={"/media/d4c8de47deb66a714e1b.webp"} />
                                    {", durează "}
                                    <strong>
                                      {"80 de minute"}
                                    </strong>
                                    {" și vor fi programate* pe grupe de vârstă după cum urmează:"}
                                  </span>
                                </p>
</section>

<section className="event-section">
<ul className="event-activity-list">
                                  <li>
                                    <span>
                                      {"5 - 7 ani"}
                                    </span>
                                  </li>
                                  <li>
                                    <span>
                                      {"8 - 10 ani"}
                                    </span>
                                  </li>
                                  <li>
                                    <span>
                                      {"11 - 12 ani"}
                                    </span>
                                  </li>
                                </ul>
<p className="event-participation">
                                  <span>
                                    {"* Ora exactă de desfășurare a atelierelor se va stabili în urma înscrierilor."}
                                  </span>
                                </p>
<p className="event-participation">
                                  <span>
                                    {"Participarea este "}
                                    <span>
                                      {"gratuită"}
                                    </span>
                                    {" pentru cursanții Pro Erudio. Dacă există doritori și în rândul prietenilor dumneavoastră (copii care nu participă la cursurile noastre), atelierul costă 30 lei."}
                                  </span>
                                </p>
<p className="event-participation">
                                  <span>
                                    {"Înscrierea la atelier se face printr-un email la "}
                                    <a href={"mailto:office@proerudio.ro"}>
                                      {"office@proerudio.ro"}
                                    </a>
                                    {" sau un SMS la 0771 753 323. La înscriere este necesar să specificați numele și vârsta copilului participant."}
                                  </span>
                                </p>
<p className="event-participation">
                                  <span>
                                    {"Termen-limită pentru înscrieri: "}
                                    <span>
                                      {"30 noiembrie 2017"}
                                    </span>
                                    {" (locurile sunt limitate și se ocupă în ordinea înscrierilor)"}
                                  </span>
                                </p>
<p className="event-partners">
                                  <span>
                                    {"Un eveniment organizat de"}
                                  </span>
                                  <br />
                                  <img loading="lazy" decoding={"async"} alt={"Pro Erudio logo"} src={"/media/24f9b73500845b203891.webp"} />
                                  <span>
                                    {"în parteneriat cu"}
                                  </span>
                                  <br />

                                </p>
</section>
</article>
  </ContentPageLayout>;
}
