import CourseDetailsCard from '@/components/CourseDetailsCard';
import { getPageImage } from "@/lib/page-images";
import ContentPageLayout from '@/components/ContentPageLayout';
import image0 from "@/assets/about-classroom.jpg";

export default function Page() {
  return <ContentPageLayout bodyClass="detail-page-body bg-muted/35 py-16 md:py-24" hero={
    <section className={"desktop-page-hero page-hero relative isolate overflow-hidden bg-foreground text-background"}>
      <img src={"https://www.proerudio.ro/wp-content/uploads/2018/10/clubul-iubeste-arta.jpg"} alt={""} className={"absolute inset-0 h-full w-full object-cover"} />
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
          {"Clubul Iubeste ARTA"}
        </h1>
      </div>
    </section>
  }>
    <article className={"page-content min-w-0 rounded-2xl border bg-card p-6 shadow-sm md:p-10"}>
      <section className={"mobile-page-intro"} aria-label={"Clubul Iubeste ARTA"}>
        <img src={"https://www.proerudio.ro/wp-content/uploads/2018/10/clubul-iubeste-arta.jpg"} alt={"Clubul Iubeste ARTA"} decoding={"async"} />
        <h1>
          {"Clubul Iubeste ARTA"}
        </h1>
      </section>
      <div>
        <div itemProp={"mainContentOfPage"}>
          <div data-id={"10730"}></div>
          <section>
            <div>
              <div>
                <div>
                  <div>
                    <div>
                      <div>
                        <div>
                          <div>
                            <figure className={"original-intro-image"}>
                              <div>
                                <img decoding={"async"} alt={""} title={"clubul-iubeste-arta"} srcSet={"https://www.proerudio.ro/wp-content/uploads/2018/10/clubul-iubeste-arta.jpg 1200w, https://www.proerudio.ro/wp-content/uploads/2018/10/clubul-iubeste-arta-300x157.jpg 300w, https://www.proerudio.ro/wp-content/uploads/2018/10/clubul-iubeste-arta-768x402.jpg 768w, https://www.proerudio.ro/wp-content/uploads/2018/10/clubul-iubeste-arta-1024x536.jpg 1024w, https://www.proerudio.ro/wp-content/uploads/2018/10/clubul-iubeste-arta-260x136.jpg 260w, https://www.proerudio.ro/wp-content/uploads/2018/10/clubul-iubeste-arta-50x26.jpg 50w, https://www.proerudio.ro/wp-content/uploads/2018/10/clubul-iubeste-arta-143x75.jpg 143w"} sizes={"(max-width:767px) 480px, (max-width:1200px) 100vw, 1200px"} src={"https://www.proerudio.ro/wp-content/uploads/2018/10/clubul-iubeste-arta.jpg"} />
                              </div>
                            </figure>
                          </div>
                          <div>
                            <div>
                              <h2>
                                <span>
                                  {"Clubul"}
                                </span>
                                {" "}<strong>{"iubește ARTA"}</strong>
                              </h2>
                            </div>
                          </div>
                          <div>
                            <div>
                              <div data-href={"https://www.facebook.com/proerudio"} data-layout={"standard"} data-action={"like"} data-show-faces={"false"} data-share={"false"}></div>
                            </div>
                          </div>
                          <div>
                            <div>
                              <div>
                                <div>
                                  <div>
                                    <div>
                                      <div data-wow-delay={"0ms"} data-wow-iteration={"1"}>
                                        <h2>
                                          <span>
                                            {"Clubul "}<strong>{"iubește ARTA"}</strong>{" – prezentare generală"}
                                          </span>
                                        </h2>
                                      </div>
                                      <div>
                                        <div>
                                          <p>
                                            {"De ce arta? Arta are o multitudine de forme și toate ajută la dezvoltarea copiilor: dansul, muzica, teatrul și nu în ultimul rând, artele plastice."}
                                          </p>
                                          <p>
                                            {"De-a lungul timpului, oameni de știință din diferite domenii: educație, psihologie, antropologie au subliniat importanța artei atât în dezvoltarea individului, cât și în dezvoltarea societății."}
                                          </p>
                                          <p>
                                            {"Iată 10 abilități și caracteristici dezvoltate prin artă:"}
                                          </p>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div>
                                    <div></div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div>
                            <div>
                              <div>
                                <div>
                                  <div>
                                    <div>
                                      <div>
                                        <div>
                                          <h4>
                                            {"CREATIVITATE"}
                                          </h4>
                                          <p>
                                            {"Este cunoscut că arta dezvoltă creativitatea copiilor și îi încurajează să-și folosească imaginația într-un mod artistic. Deși de cele mai multe ori creativitatea este corelată artei, aceasta este foarte importantă și în procesul de rezolvare a problemelor într-un mod ingenios. Inovația merge mâna în mâna cu creativitatea, iar noi credem cu tărie că inovația este necesară progresului și evoluției noastre ca oameni și ca societate."}
                                          </p>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div>
                                    <div>
                                      <div>
                                        <div>
                                          <h4>
                                            {"ABILITĂȚI MOTORII"}
                                          </h4>
                                          <p>
                                            {"Cu cât arta este introdusă în viața copilului mai devreme, cu atât va avea mai mult de câștigat în această arie. De la ținerea în mâna a diferitelor instrumente, la mânuirea unei diversități mare de materiale, artele ajută copiii să învețe să-și folosească mânuțele cu precizie și atenție."}
                                          </p>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div>
                                    <div>
                                      <div>
                                        <div>
                                          <h4>
                                            {"ÎNVĂȚAREA VIZUALĂ"}
                                          </h4>
                                          <p>
                                            {"Valabil mai ales pentru copiii mici, desenul, pictura, sculptura și colajul ajută la dezvoltarea inteligenței de tip visual-spațial."}
                                            <i>
                                              {"‘Copiii au nevoie să știe mai multe despre lume decât ce pot învață prin cuvinte și numere’"}
                                            </i>
                                            {", spune Dr. Kerry Freedman de la Universitatea “Northern Illinois”."}
                                            <span lang={"DE"}>
                                              {"Prin artă copiii învață să interpreteze, să redea idei, gânduri și emoții folosind informație vizuală."}
                                            </span>
                                          </p>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div>
                                    <div>
                                      <div>
                                        <div>
                                          <h4>
                                            {"PERSEVERENȚA"}
                                          </h4>
                                          <p>
                                            {"Nimic nu este ușor când încerci pentru prima dată, dar proiectele de artă îi încurajează pe cei mici să nu renunțe. Motivația intrinsecă este cea mai importantă aici, pentru că nu participă pentru că așa li s-a spus, ci participă pentru că își doresc să o facă. Dacă sunt nemulțumiți de rezultat, copiii vor cere să o ia de la început pentru că doar ei știu ce vor să creeze."}
                                          </p>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div>
                                    <div>
                                      <div>
                                        <div>
                                          <h4>
                                            {"COLABORAREA"}
                                          </h4>
                                          <p>
                                            {"De această dată, nu arta în sine este cea care dezvoltă abilitățile de colaborare, ci mediul în care se desfășoară activitățile. Copiii trebuie să învețe să împartă, să se ajute unii pe alții, să ia decizii împreună și să dea feed-back pozitiv colegilor. Astfel, nu doar proiectele de grup sunt cele care promovează colaborarea, ci și cele individuale."}
                                          </p>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div>
                                    <div></div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div>
                              <div>
                                <div>
                                  <div>
                                    <div>
                                      <div>
                                        <div>
                                          <h4>
                                            {"PERFORMANȚA ACADEMICĂ"}
                                          </h4>
                                          <p>
                                            {"Un proiect de artă dezvoltă o gamă largă de abilități ce vor contribui și la îmbunătățirea progresului academic al copiilor. Dexteritatea, motricitatea fină, răbdarea șiatenția la detalii sunt doar câteva exemple de abilități dezvoltate în cadrul orelor de artă, abilități care susțin capacitatea copiilor de a învăța și a se adapta diferitelor situații din viața de școlar."}
                                          </p>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div>
                                    <div>
                                      <div>
                                        <div>
                                          <h4>
                                            {"ÎNCREDEREA DE SINE"}
                                          </h4>
                                          <p>
                                            {"În lumea imaginației nu există corect sau greșit, ceea ce permite copiilor să se exprime liber și cu încredere. Satisfacția resimțită în urma finalizării proiectelor propuse contribuie în mod direct la creșterea încrederii de sine. Pe lângă asta, coordonatorii noștri au grijă să laude atât reușitele copiilor, cât și efortul depus, indiferent de rezultat."}
                                          </p>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div>
                                    <div>
                                      <div>
                                        <div>
                                          <h4>
                                            {"LUAREA DECIZIILOR"}
                                          </h4>
                                          <p>
                                            {"Artele susțin dezvoltarea abilității de rezolvare a problemelor prin amplificarea creativității și gândirii critice. Vizualizarea posibilelor consecințe ale deciziilor noastre (de exemplu prin combinarea culorilor), precum și abilitatea de a vedea soluții inovatoare (transformăm un copac într-un om) sunt alte două abilități dezvoltate de artă și care ii vor asista pe copii in luarea deciziilor de-a lungul vieții."}
                                          </p>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div>
                                    <div>
                                      <div>
                                        <div>
                                          <h4>
                                            {"CONCENTRAREA"}
                                          </h4>
                                          <p>
                                            {"Cu toții simțim viteza lumii în care trăim, fiind obișnuiți să ne mișcăm repede și să obținem rezultate imediate (în general printr-o simplă apăsare pe butonul potrivit). Arta îi învață pe copii să încetinească, să fie atenți și să se concentreze la detalii. Să te poți detașa de alte zgomote, gânduri sau senzații și să fii trup și suflet implicat în activitatea desfășurată este o abilitate pe care toți ar trebui să o exersăm."}
                                          </p>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div>
                                    <div>
                                      <div>
                                        <div>
                                          <h4>
                                            {"RESPONSABILITATE / RASPUNDERE"}
                                          </h4>
                                          <p>
                                            {"Posibilitatea de a lua singuri decizii cu privire la proiectul lor este primul pas în a învăța să-și asume responsabilitatea. Dacă nu ne place cum se potrivesc două culori, nu trebuie decât să recunoaștem că am ales o combinație nepotrivită, să schimbăm una dintre ele și gata! Fără consecințe grave, copiii se vor simți în siguranță și vor învăța că pentru orice greșeală există o rezolvare."}
                                          </p>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div>
                            <div>
                              <div>
                                <div>
                                  <div>
                                    <div>
                                      <div data-wow-delay={"0ms"} data-wow-iteration={"1"}>
                                        <p>
                                          <b>
                                            <strong>
                                              {"Clubul Iubește arta"}
                                            </strong>
                                          </b>
                                          {"este o comunitate de oameni care apreciază și înțeleg importanța artei. În fiecare dintre noi există un mic artist sau chiar un mic critic de artă. Ca membru al clubului, veți primi invitații la toate evenimentele noastre, ce vor avea loc, în general, în zile de sâmbătă și vor dura 2 ore."}
                                        </p>
                                        <p>
                                          {"Atmosfera evenimentelor este una destinsă și relaxată, potrivită pentru a crește confortul și încrederea de sine a copiilor, precum și pentru a-i încuraja să comunice și să interacționeze unii cu alții. Nu vor exista două ședințe la fel, scopul fiind să oferim experiențe cât mai diverse micuților. Accentul în cadrul activităților clubului este pus pe libertatea copiilor de exprimare artistică prin proiectele individuale și de grup, dar și pe exprimarea opiniilor personale într-un mod cât mai coerent și argumentat."}
                                        </p>
                                        <p>
                                          {"Spre deosebire de cursurile oferite în cadrul Proiectului “ARTA”, clubul nu separă copiii în grupe de vârstă. Ne întâlnim cu toții în același spațiu, în același timp, fiind o oportunitate educativă de a interacționa și a învăța să comunice cu alți copii, de vârste diferite. Desigur, coordonatorul nostru va fi prezent pentru a-i ajuta și a le dirija conversațiile la început. Din experiența noastră, în mediul potrivit, copiii învață repede să se asculte și să se respecte reciproc, făcând orice activitate mai plăcută."}
                                        </p>
                                        <p>
                                          {"În cadrul ședințelor, copiii pot face cunoștință cu opere de artă celebre, unele clasice, altele moderne și de-a dreptul ciudate, pot crea ei mici opere de artă sau pot lucra în echipă pentru a construi un mic orășel de hârtie. Pot învață să creeze obiecte de utilizare obișnuită, precum o brățară, o jucărie sau un obiect decorativ pentru casă."}
                                        </p>
                                        <p>
                                          {"Membrii clubului au libertatea să aleagă evenimentele la care vor să participe, în funcție de tematica fiecăruia, dar noi încurajăm toți copiii să-și învingă teamă de necunoscut și să încerce activități complet noi pentru ei. Spre sfârșitul anului școlar, înainte de a ne împrăștia la mare, la munte sau la bunici, vom organiza o expoziție de artă în cadrul căreia părinții vor putea admira lucrările copiilor, iar cei mici se vor simți mândri de efortul depus și de rezultatele obținute."}
                                        </p>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div>
                            <div>
                              <div>
                                <div>
                                  <div>
                                    <span>
                                      <span></span>
                                    </span>
                                    <span>
                                      <span></span>
                                    </span>
                                  </div>
                                  <div>
                                    <div>
                                      <h4>
                                        {"Detalii organizatorice:"}
                                      </h4>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div>
                            <div>
                              <div>
                                <div>
                                  <CourseDetailsCard>
                                    <div className={"course-details-header"}>
                                      <div className={"course-details-photo"} style={{"backgroundImage": "url(\"" + image0 + "\")"}}>
                                        <img decoding={"async"} alt={"clubul-iubeste-arta-b"} src={"https://www.proerudio.ro/wp-content/uploads/2018/10/clubul-iubeste-arta-b.jpg"} />
                                      </div>
                                      <h2>
                                        {"CLUBUL "}<strong>{"IUBEȘTE ARTA"}</strong>
                                      </h2>
                                      <div className={"course-price"}>
                                        <sup>
                                          {"Lei"}
                                        </sup>
                                        <span>
                                          {"50"}
                                        </span>
                                        <sup></sup>
                                      </div>
                                      <hr />
                                      <p>
                                        <big>
                                          {"PROIECTUL ARTA"}
                                        </big>
                                      </p>
                                    </div>
                                    <div className={"course-details-facts"}>
                                      <span>
                                        <p></p>
                                        <ul>
                                          <li className={"course-fact"}>
                                            <span className={"course-fact-icon"}>
                                              <svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                                                <circle cx={"12"} cy={"12"} r={"9"}></circle>
                                                <path d={"M12 7v5l3 2"}></path>
                                              </svg>
                                            </span>
                                            <strong>
                                              {"Durată eveniment: "}
                                            </strong>
                                            {"2 ore"}
                                          </li>
                                          <li className={"course-fact"}>
                                            <span className={"course-fact-icon"}>
                                              <svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                                                <circle cx={"9"} cy={"8"} r={"3"}></circle>
                                                <path d={"M3 21v-3a6 6 0 0 1 12 0v3m1-16a3 3 0 0 1 0 6m3 10v-3a6 6 0 0 0-2-4"}></path>
                                              </svg>
                                            </span>
                                            <strong>
                                              {"Vârstă:"}
                                            </strong>
                                            <br />
                                            {"Contactează-ne pentru detalii"}
                                          </li>
                                        </ul>
                                        <p></p>
                                      </span>
                                    </div>
                                    <div className={"course-details-footer"}>
                                      <a href={"/inscriere-cursuri-pentru-copii-si-adolescenti/"} title={"Inscrie-te la acest curs"} className={"course-enroll-button"}>
                                        <span>
                                          {"Inscrie-te la acest curs"}
                                        </span>
                                      </a>
                                    </div>
                                  </CourseDetailsCard>
                                </div>
                              </div>
                            </div>
                            <div>
                              <div>
                                <div>
                                  <div>
                                    <div>
                                      <h2>
                                        {"Clubul "}<strong>{"Iubește ARTA"}</strong>{" pe scurt …"}
                                      </h2>
                                    </div>
                                  </div>
                                  <div>
                                    <div>
                                      <ul>
                                        <li>
                                          {"Comunitate"}
                                        </li>
                                        <li>
                                          {"Pasiune"}
                                        </li>
                                        <li>
                                          {"Distracție"}
                                        </li>
                                        <li>
                                          {"Educație"}
                                        </li>
                                        <li>
                                          {"Provocare"}
                                        </li>
                                      </ul>
                                    </div>
                                  </div>
                                  <div>
                                    <div>
                                      <div>
                                        <div>
                                          <p>
                                            <strong>
                                              {"Pentru membrii:"}
                                            </strong>
                                          </p>
                                          <ul>
                                            <li>
                                              {"Înscriere gratuită"}
                                            </li>
                                            <li>
                                              {"Invitații la toate evenimentele"}
                                            </li>
                                            <li>
                                              {"Participare gratuită la expoziția anuală"}
                                            </li>
                                          </ul>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div>
                                    <div>
                                      <h4>
                                        {"OFERTĂ: Dacă participați la 4 evenimente, al cincilea eveniment devine gratuit"}
                                      </h4>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div>
                            <div>
                              <div>
                                <div>
                                  <div>
                                    <div>
                                      <h4>
                                        {"Acest eveniment este realizat in colaborare cu:"}
                                      </h4>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div>
                              <div>
                                <div>
                                  <div>
                                    <div>
                                      <p>
                                        <img decoding={"async"} alt={""} srcSet={"https://www.proerudio.ro/wp-content/uploads/2016/12/puideom-300x131.jpg 300w, https://www.proerudio.ro/wp-content/uploads/2016/12/puideom-768x336.jpg 768w, https://www.proerudio.ro/wp-content/uploads/2016/12/puideom-260x114.jpg 260w, https://www.proerudio.ro/wp-content/uploads/2016/12/puideom-50x22.jpg 50w, https://www.proerudio.ro/wp-content/uploads/2016/12/puideom-150x66.jpg 150w, https://www.proerudio.ro/wp-content/uploads/2016/12/puideom.jpg 831w"} sizes={"(max-width:767px) 300px, 300px"} src={"https://www.proerudio.ro/wp-content/uploads/2016/12/puideom-300x131.jpg"} />
                                      </p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div>
                            <div>
                              <div>
                                <div></div>
                              </div>
                            </div>
                            <div>
                              <div>
                                <div>
                                  <div>
                                    <div>
                                      <div data-href={"https://www.facebook.com/proerudio"} data-layout={"standard"} data-action={"like"} data-show-faces={"true"} data-share={"false"}></div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div>
                              <div>
                                <div>
                                  <div>
                                    <div>
                                      <div data-href={"https://www.facebook.com/proerudio"} data-layout={"standard"} data-action={"like"} data-show-faces={"true"} data-share={"false"}>
                                        <div>
                                          <div className={"course-share"}>
                                            <span>
                                              {"Share this..."}
                                            </span>
                                            <br />
                                            <ul className={"course-share-links"}>
                                              <li>
                                                <a data-site={"facebook"} href={"https://www.facebook.com/sharer.php?t=Clubul Iubeste ARTA&u=https://www.proerudio.ro/alte-cursuri-pentru-copii/proiectul-arta/clubul-iubeste-arta/"} target={"_blank"} rel={"noopener noreferrer"}>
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
                                                <a data-site={"pinterest"} href={"https://pinterest.com/pin/create/button/?description=Clubul Iubeste ARTA&media=&url=https://www.proerudio.ro/alte-cursuri-pentru-copii/proiectul-arta/clubul-iubeste-arta/"} target={"_blank"} rel={"noopener noreferrer"}>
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
                                                <a data-site={"twitter"} href={"https://twitter.com/intent/tweet?text=Clubul Iubeste ARTA&url=https://www.proerudio.ro/alte-cursuri-pentru-copii/proiectul-arta/clubul-iubeste-arta/&via="} target={"_blank"} rel={"noopener noreferrer"}>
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
                                                <a data-site={"linkedin"} href={"https://www.linkedin.com/shareArticle?title=Clubul Iubeste ARTA&url=https://www.proerudio.ro/alte-cursuri-pentru-copii/proiectul-arta/clubul-iubeste-arta/"} target={"_blank"} rel={"noopener noreferrer"}>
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
                                                  <div title={"Linkedin"}>
                                                    {"Linkedin"}
                                                  </div>
                                                </a>
                                              </li>
                                            </ul>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div>
                    <div>
                      <div>
                        <div>
                          <div>
                            <div>
                              <h3>
                                {"Alte proiecte ARTA:"}
                              </h3>
                            </div>
                          </div>
                          <div>
                            <span>
                              <span></span>
                            </span>
                            <span>
                              <span></span>
                            </span>
                          </div>
                          <div>
                            <div className={"related-content-grid"}>
                              <a href={"/alte-cursuri-pentru-copii/proiectul-arta/cutiuta-magica/"} className={"related-content-card"}>
                                <div className={"related-content-media"} style={{"backgroundImage": `url("${getPageImage("/alte-cursuri-pentru-copii/proiectul-arta/cutiuta-magica/")}")`}}>
                                  <h3>
                                    {"Cutiuța magică"}
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Cursuri Pro Erudio"}
                                  </span>
                                  <p>
                                    {"Este un curs proiectat să încurajeze imaginația copiilor. Ce poți crea din hârtie, lipici, sfoară și câteva culori? O câmpie cu flori, desigur! Sau niște fluturași!"}
                                  </p>
                                  <span className={"related-content-action"}>
                                    {"Vezi cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a href={"/alte-cursuri-pentru-copii/proiectul-arta/pictaaam/"} className={"related-content-card"}>
                                <div className={"related-content-media"} style={{"backgroundImage": `url("${getPageImage("/alte-cursuri-pentru-copii/proiectul-arta/pictaaam/")}")`}}>
                                  <h3>
                                    {"Pictăăăm"}
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Cursuri Pro Erudio"}
                                  </span>
                                  <p>
                                    {"Când ne gândim la pictură ne gândim la marii artiști ai trecutului și prezentului, la tablouri care se vând cu milioane de dolari, la picturi murale și mulți ani de exercițiu pentru a dobândi abilitățile și cunoștințele necesare pentru a stăpâni această formă de artă… sau nu?"}
                                  </p>
                                  <span className={"related-content-action"}>
                                    {"Vezi cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
          <a href={"/alte-cursuri-pentru-copii/cursuri-de-dezvoltare-personala-copii/creioane-si-culori/"} className={"related-content-card"}>
                                <div className={"related-content-media"} style={{"backgroundImage": `url("${getPageImage("/alte-cursuri-pentru-copii/cursuri-de-dezvoltare-personala-copii/creioane-si-culori/")}")`}}>
                                  <h3>
                                    {"Creioane și culori"}
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Cursuri Pro Erudio"}
                                  </span>
                                  <p>
                                    {"Desen și explorarea culorilor pentru copii de 5–7 și 8–10 ani."}
                                  </p>
                                  <span className={"related-content-action"}>
                                    {"Vezi cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div>
                    <div>
                      <div>
                        <div></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section>
            <div>
              <div>
                <div></div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </article>
  </ContentPageLayout>;
}
