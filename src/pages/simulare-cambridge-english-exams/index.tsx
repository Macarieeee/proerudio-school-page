import { ResponsivePhoto } from '@/components/ResponsivePhoto';
import heroImage640w from '@/assets/optimized/be23420eb2e8bf-640w.webp';
import heroImage1280w from '@/assets/optimized/be23420eb2e8bf-1280w.webp';
import { ContentHeading } from '@/components/ContentPresentation';
import { CalendarDays as ContentCalendarDaysIcon, PencilLine as ContentPencilLineIcon, ClipboardCheck as ContentClipboardCheckIcon, Sprout as ContentSproutIcon, Target as ContentTargetIcon } from 'lucide-react';
import ImportantNotice from '@/components/ImportantNotice';
import EventWelcome from '@/components/EventWelcome';
import heroImage from '@/assets/optimized/be23420eb2e8bf-1920w.webp';
import ContentPageLayout from '@/components/ContentPageLayout';


export default function Page() {
  return <ContentPageLayout bodyClass="detail-page-body bg-muted/35 py-16 md:py-24" hero={
    <section className={"desktop-page-hero page-hero relative isolate overflow-hidden bg-foreground text-background"}>
      <ResponsivePhoto variant="hero" srcSet={`${heroImage640w} 640w, ${heroImage1280w} 1280w, ${heroImage} 1920w`} sizes="100vw" src={heroImage} alt={""} className={"absolute inset-0 h-full w-full object-cover"} />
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
          {"Pro Erudio · School of English"}
        </p>
        <h1 className={"max-w-5xl text-4xl font-bold leading-tight md:text-6xl"}>
          {"Simulare Cambridge English Exams"}
        </h1>
      </div>
    </section>
  }>
    <article className="page-content event-page event-theme-blue min-w-0 rounded-2xl border bg-card p-6 shadow-sm md:p-10 structured-content content-theme-blue">
<section className={"mobile-page-intro"} aria-label={"Simulare Cambridge English Exams"}>
        <img loading="lazy" src={"/media/f2405ff652543294da4c.webp"} alt={"Simulare Cambridge English Exams"} decoding={"async"} />
        <h1>
          {"Simulare Cambridge English Exams"}
        </h1>
      </section>

<figure className={"original-intro-image"}>
                              <div>

                              </div>
                            </figure>

<EventWelcome event="simulare-cambridge-english-exams" />
<section className="event-section" id="event-content">

<p>
                                <span>
                                  {"Doriți să vă înscrieți la examenele Cambridge English, dar nu sunteți siguri că ați ajuns la nivelul de cunoștințe de limba engleză necesar promovării?"}
                                  <br />
                                  {"\nSau poate doar doriți să vă evaluați în mod obiectiv și structurat cunoștințele. "}
                                </span>
                              </p>
</section>

<section className="event-section">
<p>
                                <span>
                                  {"Pentru oricare dintre aceste scopuri, vă recomandăm să vă înscrieți la simularea de examen corespunzătoare nivelului așteptat"}
                                </span>
                                <br />
                                <span>
                                  {" (în acest sens, vă invităm să discutați cu profesorul de la grupă)."}
                                </span>
                              </p>
<p>
                                {"Așa cum v-am obișnuit, sfârșitul iernii este perioada simulărilor pentru examenele Cambridge English după cum urmează:"}
                              </p>
</section>

<section className="event-section">
<ContentHeading as="h2" data-heading-style="h3" icon={ContentCalendarDaysIcon}>
                                {"Sâmbătă, 7 februarie 2026,"}
                              </ContentHeading>
<p>
                                <strong>
                                  {"simulare pentru examenele Cambridge English nivelurile KET, PET, FCE și CAE"}
                                </strong>
                                <br />
                                <em>
                                  {"(ora se va anunța prin email cu câteva zile înainte de probe)"}
                                </em>
                              </p>
</section>

<section className="event-section">
<ContentHeading as="h2" data-heading-style="h3" icon={ContentCalendarDaysIcon}>
                                {"Sâmbătă, 7 martie 2026,"}
                              </ContentHeading>
<p>
                                <strong>
                                  {"simulare pentru examenele Cambridge English nivelurile Pre A1, A1 și A2 (YLE – Starters, Movers și Flyers)"}
                                </strong>
                                <br />
                                <em>
                                  {"(ora se va anunța prin email cu câteva zile înainte de probe)"}
                                </em>
                              </p>
</section>

<section className="event-section">
<ContentHeading as="p" data-heading-style="h4" icon={ContentPencilLineIcon}>
                                {"Programul de desfășurare a simulării se va trimite în email joi înainte de data de examen, după terminarea perioadei de înscriere."}
                              </ContentHeading>
</section>

<section className="event-section">
<ContentHeading as="h2" icon={ContentPencilLineIcon}>
                                <span>
                                  {"De ce mi-aș înscrie copilul la o simulare de examen?"}
                                </span>
                              </ContentHeading>
</section>

<section className="event-section">
<ContentHeading as="h3" icon={ContentClipboardCheckIcon}>
                                {"1. Identificarea punctelor forte și "}
                                {"a celor"}
                                {" slabe"}
                              </ContentHeading>
<p>
                                {"Simularea de examen urmează formatul de examen și rezultatele obținute oferă informații foarte valoroase atât candidatului, cât și profesorului care îl pregătește, dar și familiei. Astfel, fiecare își cunoaște punctele forte și mai ales pe cele slabe pentru a-și doza efortul de pregătire pe abilitățile care necesită îmbunătățire."}
                              </p>
</section>

<section className="event-section">
<ContentHeading as="h3" icon={ContentClipboardCheckIcon}>
                                {"2. Creșterea motivației"}
                              </ContentHeading>
<p>
                                {"Apropierea simulării de examen reprezintă un moment în care crește motivația pentru învățare, prin urmare și timpul alocat pregătirii la limba engleză."}
                              </p>
</section>

<section className="event-section">
<ContentHeading as="h3" icon={ContentSproutIcon}>
                                {"3. Gestionarea emoțiilor"}
                              </ContentHeading>
<p>
                                {"Susținerea oricărui examen reprezintă o situație tensionată, încărcată de emoție, iar familiarizarea cu acest tip de presiune face emoțiile din examenul real mai ușor de confruntat."}
                              </p>
</section>

<section className="event-section">
<ContentHeading as="h3" icon={ContentClipboardCheckIcon}>
                                {"4. Familiarizarea cu atmosfera și structura examenului"}
                              </ContentHeading>
<p>
                                {"Pregătirea pentru examen din timpul cursului se face pe probe întrucât durata întregului examen depășește durata unui curs. Astfel, simularea devine esențială ca parte a pregătirii pentru examen întrucât verifică toate probele într-o unitate de timp asemănătoare cu cea din examenul final."}
                              </p>
</section>

<section className="event-section">
<ContentHeading as="h3" icon={ContentClipboardCheckIcon}>
                                {"5. Gestionarea timpului"}
                              </ContentHeading>
<p>
                                {"Managementul timpului este un alt factor cheie pentru succesul la examen. Candidații care știu cum să-și dozeze timpul pentru fiecare probă și ce strategii trebuie să folosească pentru a-l folosi eficient, se apropie foarte mult de succes."}
                              </p>
</section>

<section className="event-section">
<ContentHeading as="h3" icon={ContentClipboardCheckIcon}>
                                {"6. Creșterea încrederii și independenței în abordarea sarcinilor de lucru"}
                              </ContentHeading>
<p>
                                {"Simularea de examen este o oportunitate pentru folosirea și exersarea individuală a tehnicilor de abordare învățate în timpul cursului de limba engleză în absența îndrumării profesorului sau a sugestiilor venite din partea grupului de lucru."}
                              </p>
</section>

<section className="event-section">
<ContentHeading as="h3" icon={ContentTargetIcon}>
                                {"7. Stabilirea nivelului de cunoaștere a limbii engleze într-un mod obiectiv și detaliat"}
                              </ContentHeading>
<p className="event-participation">
                                {"Rezultatele obținute la simulare vor fi analizate într-un "}
                                <strong>
                                  {"Raport individual de evaluare"}
                                </strong>
                                {", în care vi se va recomanda înscrierea pentru o anumită sesiune de examene. Aceste rezultate sunt relevante pentru performanța la examenul propriu-zis. Astfel, în urma susținerii simulării putem face recomandarea pentru înscrierea la examen fără "}
                                {"riscul unei evaluări subiective. Totuși, participarea la simulare nu obligă în niciun fel candidatul să se înscrie la examenul plătit."}
                              </p>
</section>

<section className="event-section">
<ContentHeading as="h2" icon={ContentClipboardCheckIcon}>
                                <span>
                                  {"Ce trebuie să fac pentru a participa la simulare?"}
                                </span>
                              </ContentHeading>
</section>

<section className="event-section">
<ContentHeading as="h3" data-heading-style="h4" icon={ContentPencilLineIcon}>
                                {"Mă înscriu la simulare în următoarele perioade:"}
                              </ContentHeading>
<ul className="event-activity-list">
                                <li>
                                  <span lang={"DE"}>
                                    {"20 ianuarie – 4 februarie 2026"}
                                  </span>
                                  {" pentru copiii de gimnaziu și liceu (V-XII)"}
                                </li>
                                <li>
                                  {"3 – 25 februarie 2026 pentru copiii din clasele primare (II-IV)"}
                                </li>
                              </ul>
<p className="event-participation">
                                {"După rezervarea locului, "}
                                <strong>
                                  {"se achită taxa de simulare odată cu plata lunii februarie"}
                                </strong>
                                {". Taxa de simulare (toate probele de examen) este după cum urmează:"}
                              </p>
<dl className="exam-fees" aria-label="Taxe de simulare">
  <div><dt>YLE Starters</dt><dd>70 lei</dd></div>
  <div><dt>YLE – Movers și Flyers</dt><dd>80 lei</dd></div>
  <div><dt>Key/KET</dt><dd>100 lei</dd></div>
  <div><dt>Preliminary/PET</dt><dd>110 lei</dd></div>
  <div><dt>First/FCE</dt><dd>120 lei</dd></div>
  <div><dt>CAE/CPE</dt><dd>130 lei</dd></div>
</dl>
<p>
                                {"Candidații care urmează cursurile noastre vor primi o deducere din ultima taxă de curs (30 lei pentru candidații YLE și 50 lei pentru nivelurile A2-C2) "}
                                <strong>
                                  {"dacă se înscriu la examen în sesiunile noastre private din lunile iunie și iulie"}
                                </strong>
                                {"."}
                              </p>
<p>
                                <strong>
                                  {"În limita locurilor disponibile"}
                                </strong>
                                {", putem primi la simulare și elevi care nu urmează cursurile noastre de an. În acest caz, taxa de examinare este cu 30 lei mai scumpă la YLE (Starters, Movers, Flyers) și cu 50 lei mai scumpă la nivelurile A2-C2 decât pentru elevii noștri."}
                              </p>
<p>
                                {"Pentru mai multe informații (inclusiv despre cum se achită), vă rugăm să ne contactați la 0724 527 838. Vă mulțumim!"}
                              </p>
</section>

<section className="event-section">
<ContentHeading as="h4" icon={ContentPencilLineIcon}>
                                {"Modalități de înscriere:"}
                              </ContentHeading>
<ul className="event-activity-list">
                                <li>
                                  <span>
                                    <strong>
                                      {"email"}
                                    </strong>
                                    {" la "}
                                    <a href={"mailto:office@proerudio.ro"}>
                                      {"office@proerudio.ro"}
                                    </a>
                                  </span>
                                </li>
                                <li>
                                  <span>
                                    <strong>
                                      {"sms"}
                                    </strong>
                                    {" la 0771.753.323"}
                                  </span>
                                </li>
                                <li>
                                  <span>
                                    {"direct la "}
                                    <strong>
                                      {"secretariat"}
                                    </strong>
                                    {" (Adelina) sau la profesorul de la grupă (doar pentru cursanții Pro Erudio)"}
                                  </span>
                                </li>
                              </ul>
</section>

<section className="event-section">
<ImportantNotice title="Recomandări pentru înscriere">
<p>
                                <span>
                                  {"Dacă nu cunoașteti nivelul la care ar trebui să se înscrie fiul/fiica dumneavoastră, vă rugăm să cereți părerea profesorului de la curs."}
                                </span>
                              </p>
</ImportantNotice>
</section>

<section className="event-section">
<ContentHeading as="h4" icon={ContentPencilLineIcon}>
                                {"ATENȚIE! Locurile sunt limitate și se vor ocupa în ordinea înscrierii!"}
                              </ContentHeading>
</section>

<section className="event-section">
<ContentHeading as="h3" icon={ContentClipboardCheckIcon}>
                                <span>
                                  {"Mulțumim European Examinations Centre pentru sprijinul acordat la organizarea simulărilor de examen"}
                                </span>
                              </ContentHeading>
<span>
                                      <span></span>
                                    </span>
<span>
                                      <span></span>
                                    </span>
</section>

<div className={"course-share"}>
                                            <span>
                                              {"Distribuie"}
                                            </span>
                                            <br />
                                            <ul className={"course-share-links"}>
                                              <li>
                                                <a data-site={"facebook"} href={"https://www.facebook.com/sharer.php?t=Simulare Cambridge English Exams&u=https://www.proerudio.ro/evenimente/simulare-cambridge-english-exams/"} target={"_blank"} rel={"noopener noreferrer"}>
                                                  <span>
                                                    <svg xmlns={"http://www.w3.org/2000/svg"} fill={"#fff"} preserveAspectRatio={"xMidYMid meet"} viewBox={"0 0 40 40"}>
                                                      <g>
                                                        <path d={"m21.7 16.7h5v5h-5v11.6h-5v-11.6h-5v-5h5v-2.1c0-2 0.6-4.5 1.8-5.9 1.3-1.3 2.8-2 4.7-2h3.5v5h-3.5c-0.9 0-1.5 0.6-1.5 1.5v3.5z"}></path>
                                                      </g>
                                                    </svg>
                                                  </span>
                                                  <span>
                                                    <svg xmlns={"http://www.w3.org/2000/svg"} viewBox={"0 0 16 28"}>
                                                      <path fill={"#3B5998"} d={"M10.7,10.7 L15.7,10.7 L15.7,15.7 L10.7,15.7 L10.7,27.3 L5.7,27.3 L5.7,15.7 L0.7,15.7 L0.7,10.7 L5.7,10.7 L5.7,8.6 C5.7,6.6 6.3,4.1 7.5,2.7 C8.8,1.4 10.3,0.7 12.2,0.7 L15.7,0.7 L15.7,5.7 L12.2,5.7 C11.3,5.7 10.7,6.3 10.7,7.2 L10.7,10.7 Z"}></path>
                                                    </svg>
                                                  </span>
                                                  <div title={"Facebook"}>
                                                    {"Facebook"}
                                                  </div>
                                                </a>
                                              </li>
                                              <li>
                                                <a data-site={"pinterest"} href={"https://pinterest.com/pin/create/button/?description=Simulare Cambridge English Exams&media=&url=https://www.proerudio.ro/evenimente/simulare-cambridge-english-exams/"} target={"_blank"} rel={"noopener noreferrer"}>
                                                  <span>
                                                    <svg xmlns={"http://www.w3.org/2000/svg"} fill={"#fff"} preserveAspectRatio={"xMidYMid meet"} viewBox={"0 0 40 40"}>
                                                      <g>
                                                        <path d={"m37.3 20q0 4.7-2.3 8.6t-6.3 6.2-8.6 2.3q-2.4 0-4.8-0.7 1.3-2 1.7-3.6 0.2-0.8 1.2-4.7 0.5 0.8 1.7 1.5t2.5 0.6q2.7 0 4.8-1.5t3.3-4.2 1.2-6.1q0-2.5-1.4-4.7t-3.8-3.7-5.7-1.4q-2.4 0-4.4 0.7t-3.4 1.7-2.5 2.4-1.5 2.9-0.4 3q0 2.4 0.8 4.1t2.7 2.5q0.6 0.3 0.8-0.5 0.1-0.1 0.2-0.6t0.2-0.7q0.1-0.5-0.3-1-1.1-1.3-1.1-3.3 0-3.4 2.3-5.8t6.1-2.5q3.4 0 5.3 1.9t1.9 4.7q0 3.8-1.6 6.5t-3.9 2.6q-1.3 0-2.2-0.9t-0.5-2.4q0.2-0.8 0.6-2.1t0.7-2.3 0.2-1.6q0-1.2-0.6-1.9t-1.7-0.7q-1.4 0-2.3 1.2t-1 3.2q0 1.6 0.6 2.7l-2.2 9.4q-0.4 1.5-0.3 3.9-4.6-2-7.5-6.3t-2.8-9.4q0-4.7 2.3-8.6t6.2-6.2 8.6-2.3 8.6 2.3 6.3 6.2 2.3 8.6z"}></path>
                                                      </g>
                                                    </svg>
                                                  </span>
                                                  <span>
                                                    <svg xmlns={"http://www.w3.org/2000/svg"} viewBox={"0 0 35 36"}>
                                                      <path fill={"#CB2027"} d={"M35.3,18 C35.3,21.1333333 34.5333333,24 33,26.6 C31.4666667,29.2 29.3666667,31.2666667 26.7,32.8 C24.0333333,34.3333333 21.1666667,35.1 18.1,35.1 C16.5,35.1 14.9,34.8666667 13.3,34.4 C14.1666667,33.0666667 14.7333333,31.8666667 15,30.8 C15.1333333,30.2666667 15.5333333,28.7 16.2,26.1 C16.5333333,26.6333333 17.1,27.1333333 17.9,27.6 C18.7,28.0666667 19.5333333,28.2666667 20.4,28.2 C22.2,28.2 23.8,27.7 25.2,26.7 C26.6,25.7 27.7,24.3 28.5,22.5 C29.3,20.7 29.7,18.6666667 29.7,16.4 C29.7,14.7333333 29.2333333,13.1666667 28.3,11.7 C27.3666667,10.2333333 26.1,9 24.5,8 C22.9,7 21,6.53333333 18.8,6.6 C17.2,6.6 15.7333333,6.83333333 14.4,7.3 C13.0666667,7.76666667 11.9333333,8.33333333 11,9 C10.0666667,9.66666667 9.23333333,10.4666667 8.5,11.4 C7.76666667,12.3333333 7.26666667,13.3 7,14.3 C6.73333333,15.3 6.6,16.3 6.6,17.3 C6.6,18.9 6.86666667,20.2666667 7.4,21.4 C7.93333333,22.5333333 8.83333333,23.3666667 10.1,23.9 C10.5,24.1 10.7666667,23.9333333 10.9,23.4 C10.9666667,23.3333333 11.0333333,23.1333333 11.1,22.8 C11.1666667,22.4666667 11.2333333,22.2333333 11.3,22.1 C11.3666667,21.7666667 11.2666667,21.4333333 11,21.1 C10.2666667,20.2333333 9.9,19.1333333 9.9,17.8 C9.9,15.5333333 10.6666667,13.6 12.2,12 C13.7333333,10.4 15.7666667,9.56666667 18.3,9.5 C20.5666667,9.5 22.3333333,10.1333333 23.6,11.4 C24.8666667,12.6666667 25.5,14.2333333 25.5,16.1 C25.5,18.6333333 24.9666667,20.8 23.9,22.6 C22.8333333,24.4 21.5333333,25.2666667 20,25.2 C19.1333333,25.2 18.4,24.9 17.8,24.3 C17.2,23.7 17.0333333,22.9 17.3,21.9 C17.4333333,21.3666667 17.6333333,20.6666667 17.9,19.8 C18.1666667,18.9333333 18.4,18.1666667 18.6,17.5 C18.8,16.8333333 18.8666667,16.3 18.8,15.9 C18.8,15.1 18.6,14.4666667 18.2,14 C17.8,13.5333333 17.2333333,13.3 16.5,13.3 C15.5666667,13.3 14.8,13.7 14.2,14.5 C13.6,15.3 13.2666667,16.3666667 13.2,17.7 C13.2,18.7666667 13.4,19.6666667 13.8,20.4 L11.6,29.8 C11.3333333,30.8 11.2333333,32.1 11.3,33.7 C8.23333333,32.3666667 5.73333333,30.2666667 3.8,27.4 C1.86666667,24.5333333 0.933333333,21.4 1,18 C1,14.8666667 1.76666667,12 3.3,9.4 C4.83333333,6.8 6.9,4.73333333 9.5,3.2 C12.1,1.66666667 14.9666667,0.9 18.1,0.9 C21.2333333,0.9 24.1,1.66666667 26.7,3.2 C29.3,4.73333333 31.4,6.8 33,9.4 C34.6,12 35.3666667,14.8666667 35.3,18 Z"} transform={"translate(-1)"}></path>
                                                    </svg>
                                                  </span>
                                                  <div title={"Pinterest"}>
                                                    {"Pinterest"}
                                                  </div>
                                                </a>
                                              </li>
                                              <li>
                                                <a data-site={"twitter"} href={"https://twitter.com/intent/tweet?text=Simulare Cambridge English Exams&url=https://www.proerudio.ro/evenimente/simulare-cambridge-english-exams/&via="} target={"_blank"} rel={"noopener noreferrer"}>
                                                  <span>
                                                    <svg viewBox={"0 0 25 25"} fill={"none"} xmlns={"http://www.w3.org/2000/svg"}>
                                                      <path d={"M14.4821 11.6218L21.0389 4H19.4852L13.7919 10.6179L9.24467 4H4L10.8763 14.0074L4 22H5.55385L11.5661 15.0113L16.3683 22H21.613L14.4821 11.6218ZM6.11371 5.16972H8.50031L19.4859 20.8835H17.0993L6.11371 5.16972Z"} fill={"white"}></path>
                                                    </svg>
                                                  </span>
                                                  <span>
                                                    <svg viewBox={"0 0 25 25"} fill={"none"} xmlns={"http://www.w3.org/2000/svg"}>
                                                      <path d={"M14.4821 11.6218L21.0389 4H19.4852L13.7919 10.6179L9.24467 4H4L10.8763 14.0074L4 22H5.55385L11.5661 15.0113L16.3683 22H21.613L14.4821 11.6218ZM6.11371 5.16972H8.50031L19.4859 20.8835H17.0993L6.11371 5.16972Z"} fill={"#000000"}></path>
                                                    </svg>
                                                  </span>
                                                  <div title={"Twitter"}>
                                                    {"Twitter"}
                                                  </div>
                                                </a>
                                              </li>
                                              <li>
                                                <a data-site={"linkedin"} href={"https://www.linkedin.com/shareArticle?title=Simulare Cambridge English Exams&url=https://www.proerudio.ro/evenimente/simulare-cambridge-english-exams/"} target={"_blank"} rel={"noopener noreferrer"}>
                                                  <span>
                                                    <svg xmlns={"http://www.w3.org/2000/svg"} fill={"#fff"} preserveAspectRatio={"xMidYMid meet"} viewBox={"0 0 40 40"}>
                                                      <g>
                                                        <path d={"m13.3 31.7h-5v-16.7h5v16.7z m18.4 0h-5v-8.9c0-2.4-0.9-3.5-2.5-3.5-1.3 0-2.1 0.6-2.5 1.9v10.5h-5s0-15 0-16.7h3.9l0.3 3.3h0.1c1-1.6 2.7-2.8 4.9-2.8 1.7 0 3.1 0.5 4.2 1.7 1 1.2 1.6 2.8 1.6 5.1v9.4z m-18.3-20.9c0 1.4-1.1 2.5-2.6 2.5s-2.5-1.1-2.5-2.5 1.1-2.5 2.5-2.5 2.6 1.2 2.6 2.5z"}></path>
                                                      </g>
                                                    </svg>
                                                  </span>
                                                  <span>
                                                    <svg xmlns={"http://www.w3.org/2000/svg"} xmlnsXlink={"http://www.w3.org/1999/xlink"} viewBox={"0 0 50 50"} version={"1.1"}>
                                                      <g id={"surface97807"}>
                                                        <path d={"M 8 3.007812 C 4.53125 3.007812 2.007812 5.089844 2.007812 7.949219 C 2.007812 10.820312 4.589844 12.988281 8 12.988281 C 11.46875 12.988281 13.988281 10.871094 13.988281 7.890625 C 13.832031 5.019531 11.359375 3.007812 8 3.007812 Z M 3 15 C 2.449219 15 2 15.449219 2 16 L 2 45 C 2 45.550781 2.449219 46 3 46 L 13 46 C 13.550781 46 14 45.550781 14 45 L 14 16 C 14 15.449219 13.550781 15 13 15 Z M 18 15 C 17.449219 15 17 15.449219 17 16 L 17 45 C 17 45.550781 17.449219 46 18 46 L 27 46 C 27.550781 46 28 45.550781 28 45 L 28 29.5 C 28 27.128906 29.820312 25.199219 32.140625 25.019531 C 32.261719 25 32.378906 25 32.5 25 C 32.621094 25 32.738281 25 32.859375 25.019531 C 35.179688 25.199219 37 27.128906 37 29.5 L 37 45 C 37 45.550781 37.449219 46 38 46 L 47 46 C 47.550781 46 48 45.550781 48 45 L 48 28 C 48 21.53125 44.527344 15 36.789062 15 C 33.269531 15 30.609375 16.359375 29 17.488281 L 29 16 C 29 15.449219 28.550781 15 28 15 Z M 18 15 "}></path>
                                                      </g>
                                                    </svg>
                                                  </span>
                                                  <div title={"LinkedIn"}>
                                                    {"LinkedIn"}
                                                  </div>
                                                </a>
                                              </li>
                                            </ul>
                                          </div>
</article>
  </ContentPageLayout>;
}
