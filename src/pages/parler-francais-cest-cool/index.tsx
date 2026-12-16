import { CardBackgroundPhoto, ResponsivePhoto } from '@/components/ResponsivePhoto';
import { getPageImage as getContentPageImage } from '@/lib/page-images';
import { ArticleIntroduction, ContentHeading } from '@/components/ContentPresentation';
import { Languages as ContentLanguagesIcon, UsersRound as ContentUsersRoundIcon, BookOpen as ContentBookOpenIcon, Wallet as ContentWalletIcon } from 'lucide-react';
import ImportantNotice from '@/components/ImportantNotice';
import CourseDetailsCard from '@/components/CourseDetailsCard';
import { getPageImage } from "@/lib/page-images";
import heroImage from '@/assets/course-banner-3.jpg';
import ContentPageLayout from '@/components/ContentPageLayout';
import image0 from "@/assets/about-classroom.jpg";

export default function Page() {
  return <ContentPageLayout bodyClass="detail-page-body bg-muted/35 py-16 md:py-24" hero={
    <section className={"desktop-page-hero page-hero relative isolate overflow-hidden bg-foreground text-background"}>
      <ResponsivePhoto variant="hero" src={heroImage} style={{ objectPosition: '50% 30%' }} alt={""} className={"absolute inset-0 h-full w-full object-cover"} />
      <div className={"absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/65 to-foreground/20"}></div>
      <div className={"container relative mx-auto max-w-6xl px-4 py-20 md:py-24"}>
        <a className={"mb-8 inline-flex items-center gap-2 text-sm font-semibold text-background/80"} href={"/"}>
          <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-arrow-left h-4 w-4"}>
            <path d={"m12 19-7-7 7-7"}></path>
            <path d={"M19 12H5"}></path>
          </svg>
          {"Pagina principală"}
        </a>
        {" "}<p className={"mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-background/75"}>
          <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-book-open h-4 w-4"}>
            <path d={"M12 7v14"}></path>
            <path d={"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}></path>
          </svg>
          {"Pro Erudio · School of English"}
        </p>
        <h1 className={"max-w-5xl text-4xl font-bold leading-tight md:text-6xl"}>
          <strong>Parler français, c’est cool!</strong>
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-background/90 md:text-xl">
          Curs de limba franceză pentru copii și adolescenți.
          <br />
          Disponibil la sediu și online.
        </p>
      </div>
    </section>
  }>
    <article className="page-content min-w-0 rounded-2xl border bg-card p-6 shadow-sm md:p-10 structured-content content-theme-blue">
      <section className={"mobile-page-intro mobile-page-intro-no-image"} aria-label={"Parler français, c’est cool!"}>
        <h1>
          <strong>Parler français, c’est cool!</strong>
        </h1>
        <p>
          Curs de limba franceză pentru copii și adolescenți.
          <br />
          Disponibil la sediu și online.
        </p>
      </section>
      <div>
        <div itemProp={"mainContentOfPage"}>
          <div data-id={"11100"}></div>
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

                              </div>
                            </figure>
                          </div>
                          <div>
                            <div>
                              <ArticleIntroduction title={"Parler français, c’est cool!"} label={"Cursuri Pro Erudio"} icon={ContentLanguagesIcon}><p>
                                {"Descoperă limba franceză. Comunică cu încredere. Explorează o cultură fascinantă."}
                              </p></ArticleIntroduction>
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
                                      <ContentHeading as="p" data-heading-style="h5" icon={ContentUsersRoundIcon}>
                                        {"Pentru copii și adolescenți de 11 - 17 ani (nivel A1- B1)"}
                                      </ContentHeading>
                                      <div>
                                        <div>
                                          <p>
                                            {"“Limba lui Molière” este o limbă de cultură (și nu doar din perspectiva aristocrației și burgheziei europene a secolului al XIX-lea), recunoscută pentru îmbinarea melodioasă a sunetelor sale și bogăția vocabularului. Franceza este limbă oficială în peste 29 de țări și a doua cea mai vorbită limbă din Uniunea Europeană. Istoria colonială a Franței a ajutat la răspândirea acestei limbi în același fel ca și limba engleză, ajungând să existe la nivel internațional mai puțini vorbitori nativi decât vorbitori de limbă franceză ca limbă străină. Astfel, abilitățile de a vorbi limba franceză sunt importante atât pentru relații economice la nivel internațional, cât și din motive culturale (literatură, istorie, arte plastice, muzică)."}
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
                              <p>
                                {"Odată cu răspândirea limbii engleze în lume și dezvoltarea tehnologiei în această limbă, interesul pentru învățarea limbii franceze a scăzut. În aceste condiții, cunoașterea limbii franceze devine un avantaj, oferind o șansă în plus celor care o învață, mai precis numeroase perspective de dezvoltare, inclusiv căi de acces către universul de afaceri și cel cultural."}
                              </p>
                              <p>
                                {"În plus, începând din anul școlar 2029-2030, competențele lingvistice la examenul de Bacalaureat se susțin la două limbi străine, iar învățarea limbii franceze este destul de facilă copiilor români datorită originilor comune în limba latină."}
                              </p>
                            </div>
                          </div>
                          <div>
                            <div>
                              <p>
                                {"Cursul de limba franceză Parler français, c’est cool! se adresează copiilor cu vârste de peste 11 ani (adică din clasa a V-a, când începe învățarea celei de a doua limbi străine și la școala de stat) și este structurat pe trei niveluri. La plasarea în grupe se va ține cont de vârstă și de nivelul de cunoștințe de limba franceză. Pentru plasarea în grupa corectă în cazul copiilor care au mai studiat limba franceză și în alte contexte, organizăm testare gratuită la sediul nostru."}
                              </p>
                              <p>
                                {"La Parler français, c’est cool!, aducem limba franceză aproape de interesele copiilor și adolescenților. Prin activități interactive și teme relevante pentru vârsta lor, îi încurajăm să participe, să își exprime ideile și să folosească ceea ce învață în situații concrete de comunicare."}
                              </p>
                              <ContentHeading as="p" data-heading-style="h4" icon={ContentLanguagesIcon}>
                                {"Trei niveluri, un parcurs adaptat fiecărui cursant."}
                              </ContentHeading>
                              <p>
                                {"Grupele se formează în funcție de vârstă și de cunoștințele de limba franceză, astfel încât fiecare participant să poată progresa pornind de la nivelul său."}
                              </p>
                              <ul>
                                <li>
                                  {"Parler français, c’est cool! 1 — începător: descoperim vocabularul de bază și construim primele conversații."}
                                </li>
                                <li>
                                  {"Parler français, c’est cool! 2 — elementar: consolidăm cunoștințele și exersăm comunicarea în situații familiare."}
                                </li>
                                <li>
                                  {"Parler français, c’est cool! 3 — intermediar: dezvoltăm exprimarea și explorăm texte și subiecte mai complexe."}
                                </li>
                              </ul>
                            </div>
                          </div>
                          <div>
                            <div>
                              <ContentHeading as="h3" data-heading-style="h4" icon={ContentBookOpenIcon}>
                                {"Ce învățăm la curs?"}
                              </ContentHeading>
                            </div>
                          </div>
                          <div>
                            <div>
                              <p>
                                {"Antrenăm toate cele patru abilități — ascultarea, vorbirea, citirea și scrierea — și construim treptat încrederea de a comunica în franceză."}
                              </p>
                              <p>
                                {"Pe parcursul cursului, urmărim:"}
                              </p>
                              <ul>
                                <li>
                                  {"Exprimarea orală: exersăm conversații despre propria persoană, preocupări și situații din viața de zi cu zi."}
                                </li>
                                <li>
                                  {"Înțelegerea mesajelor: învățăm să identificăm informații și să înțelegem sensul textelor și al materialelor audio/video, în funcție de nivel."}
                                </li>
                                <li>
                                  {"Exprimarea scrisă: construim texte tot mai clare și corecte, aplicând noțiunile de vocabular, ortografie și gramatică."}
                                </li>
                                <li>
                                  {"Folosirea practică a limbii: conectăm noțiunile învățate cu situații de comunicare apropiate de universul cursanților."}
                                </li>
                              </ul>
                              <ContentHeading as="h3" data-heading-style="h4" icon={ContentLanguagesIcon}>
                                {"Franceza dincolo de manual"}
                              </ContentHeading>
                              <p>
                                {"Învățarea unei limbi înseamnă și descoperirea culturii care îi dă viață. Explorăm universul unor autori precum Alexandre Dumas, Jules Verne și Victor Hugo, prin texte selectate în funcție de nivelul grupei, și folosim cântece și secvențe de film pentru a exersa înțelegerea limbii."}
                              </p>
                              <p>
                                {"Vorbim despre viața școlară din Franța, gastronomie, monumente, sărbători și tradiții. Astfel, fiecare temă devine o ocazie de a învăța cuvinte noi, de a pune întrebări și de a descoperi alte perspective."}
                              </p>
                            </div>
                          </div>
                          <div>
                            <div>
                              <div>
                                <div>
                                  <div>
                                    <div>
                                      <ContentHeading as="h2" icon={ContentWalletIcon}>
                                        {"Program și tarif"}
                                      </ContentHeading>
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
                                    <span></span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div>
                            <div>
                              <div>
                                <div>
                                  <CourseDetailsCard
  heading={<><h2>
                                        {"Parler français, c'est cool!"}
                                      </h2></>}
  category={<><p>
                                        <big>
                                          {"CURS DE LIMBA FRANCEZĂ"}
                                        </big>
                                      </p></>}
  image={{ src: getContentPageImage("/parler-francais-cest-cool/") }}
  fallbackPhoto={<div className={"course-details-photo"} style={{"backgroundImage": "url(\"" + image0 + "\")"}}>

                                      </div>}
  tariff={{ kind: 'standard', price: {"amount":"130","currency":"Lei","unit":"curs"} }}
  facts={<>
                                      <span>
                                        <p></p>
                                        <ul className="course-facts-list">
                                          <li className={"course-fact"}>
                                            <span className={"course-fact-icon"}>
                                              <svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                                                <circle cx={"12"} cy={"12"} r={"9"}></circle>
                                                <path d={"M12 7v5l3 2"}></path>
                                              </svg>
                                            </span>
                                            <strong>
                                              {"Durata unui curs: "}
                                            </strong>
                                            {"120 de minute"}
                                          </li>

                                          <li className={"course-fact"}>
                                            <span className={"course-fact-icon"}>
                                              <svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                                                <rect x={"3"} y={"5"} width={"18"} height={"16"} rx={"3"}></rect>
                                                <path d={"M7 3v4m10-4v4M3 11h18"}></path>
                                              </svg>
                                            </span>
                                            <strong>
                                              {"Frecvență: "}
                                            </strong>
                                            {"o ședință pe săptămână"}
                                          </li>

                                          <li className={"course-fact"}>
                                            <span className={"course-fact-icon"}>
                                              <svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                                                <circle cx={"9"} cy={"8"} r={"3"}></circle>
                                                <path d={"M3 21v-3a6 6 0 0 1 12 0v3m1-16a3 3 0 0 1 0 6m3 10v-3a6 6 0 0 0-2-4"}></path>
                                              </svg>
                                            </span>
                                            <strong>
                                              {"Număr de participanți: "}
                                            </strong>
                                            {"maximum 9 în grupă"}
                                          </li>

                                          <li className={"course-fact"}>
                                            <span className={"course-fact-icon"}>
                                              <svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                                                <circle cx={"9"} cy={"8"} r={"3"}></circle>
                                                <path d={"M3 21v-3a6 6 0 0 1 12 0v3m1-16a3 3 0 0 1 0 6m3 10v-3a6 6 0 0 0-2-4"}></path>
                                              </svg>
                                            </span>
                                            <strong>
                                              {"Vârstă: "}
                                            </strong>
                                            {"11 - 16 ani"}
                                          </li>
                                        </ul>
                                        <p></p>
                                      </span>
                                    </>}
  action={<>
                                      <a href="/inscriere-cursuri-pro-erudio/?course=parler-francais-cest-cool#inscriere" title={"Inscrie-te la acest curs"} className={"course-enroll-button"}>
                                        <span>
                                          {"Inscrie-te la acest curs"}
                                        </span>
                                      </a>
                                    </>}
/>
                                  <div>
                                    <div>
                                      <ImportantNotice title="Modalități de plată">
                                      <p>
                                        {"Taxa se poate achita prin virament bancar sau la casierie (etaj 2, sediul Pro Erudio Coșbuc), alegând una dintre variantele de mai jos:"}
                                      </p>
                                      <ul>
                                        <li>
                                          {"Integral, până la 20 septembrie: 4.095 lei, cu o reducere de 10%."}
                                        </li>
                                        <li>
                                          {"În cinci tranșe egale: 864 lei / tranșă, cu o reducere de 5%. Tranșele se achită în septembrie, noiembrie, ianuarie, martie și mai."}
                                        </li>
                                        <li>
                                          {"Lunar, la începutul fiecărei luni: suma se calculează înmulțind numărul maxim de ședințe din luna respectivă cu tariful unui curs."}
                                        </li>
                                      </ul>
                                      </ImportantNotice>
                                      <ContentHeading as="h3" data-heading-style="h4" icon={ContentLanguagesIcon}>
                                        {"Primul pas spre conversații în franceză începe aici"}
                                      </ContentHeading>
                                      <p>
                                        {"Oferă-i copilului tău ocazia să descopere limba franceză într-un mediu care îi încurajează curiozitatea, participarea și încrederea în propriile abilități."}
                                      </p>
                                      <p>
                                        <a className={"course-enroll-button"} href="/inscriere-cursuri-pro-erudio/?course=parler-francais-cest-cool#inscriere" title={"Înscrie-te la cursul de limbă franceză!"}>
                                          {"Înscrie-te la cursul de limbă franceză!"}
                                        </a>
                                      </p>
                                      <p>
                                        <strong></strong>
                                      </p>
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
                              <ContentHeading as="h3" icon={ContentUsersRoundIcon}>
                                {"Alte cursuri "}
                                {"pentru copii:"}
                              </ContentHeading>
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
                            <div className={"related-content-grid"} id={"card-grid-0"}>
                              <a href={"/alte-cursuri-pentru-copii/cursuri-de-limba-germana-pentru-copii-si-adolescenti/"} className={"related-content-card"}>
                                <div className="related-content-media isolate">
                                  <CardBackgroundPhoto src={getPageImage("/alte-cursuri-pentru-copii/cursuri-de-limba-germana-pentru-copii-si-adolescenti/")} />
                                  <h3>
                                    {"Cursuri de limba germană pentru copii și adolescenți"}
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Cursuri Pro Erudio"}
                                  </span>
                                  <p>{"Cunoaște cursurile de germană la Pro Erudio, unde poveștile, cântecele și exercițiile îi ajută pe copii să descopere limba."}</p>
                                  <span className={"related-content-action"}>
                                    {"Vezi cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a href={"/alte-cursuri-pentru-copii/cursuri-de-limba-spaniola-pentru-copii/"} className={"related-content-card"}>
                                <div className="related-content-media isolate">
                                  <CardBackgroundPhoto src={getPageImage("/alte-cursuri-pentru-copii/cursuri-de-limba-spaniola-pentru-copii/")} />
                                  <h3>
                                    {"Cursuri de limba spaniolă pentru copii"}
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Cursuri Pro Erudio"}
                                  </span>
                                  <p>{"Descoperă motive pentru a învăța spaniola și află cum sunt organizate cursurile pentru copii la Pro Erudio."}</p>
                                  <span className={"related-content-action"}>
                                    {"Vezi cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a href={"/alte-cursuri-pentru-copii/cursuri-de-dezvoltare-personala-copii/cursuri-de-teatru-pentru-copii/"} className={"related-content-card"}>
                                <div className="related-content-media isolate">
                                  <CardBackgroundPhoto src={getPageImage("/alte-cursuri-pentru-copii/cursuri-de-dezvoltare-personala-copii/cursuri-de-teatru-pentru-copii/")} />
                                  <h3>
                                    {"Cursuri de teatru pentru copii – Cursuri actorie Pro Erudio"}
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Cursuri Pro Erudio"}
                                  </span>
                                  <p>{"Cursuri de teatru pentru copii, cu jocuri de improvizație, dicție, pantomimă și exerciții de expresivitate."}</p>
                                  <span className={"related-content-action"}>
                                    {"Vezi cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a href={"/alte-cursuri-pentru-copii/cursuri-de-dezvoltare-personala-copii/cursuri-de-sah-pentru-copii/"} className={"related-content-card"}>
                                <div className="related-content-media isolate">
                                  <CardBackgroundPhoto src={getPageImage("/alte-cursuri-pentru-copii/cursuri-de-dezvoltare-personala-copii/cursuri-de-sah-pentru-copii/")} />
                                  <h3>
                                    {"Cursuri de șah pentru copii"}
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Cursuri Pro Erudio"}
                                  </span>
                                  <p>{"Descoperă cursurile de șah și cum jocul îi ajută pe copii să exerseze strategia, anticiparea și autocontrolul."}</p>
                                  <span className={"related-content-action"}>
                                    {"Vezi cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a href={"/alte-cursuri-pentru-copii/cursuri-de-dezvoltare-personala-copii/creioane-si-culori/"} className={"related-content-card"}>
                                <div className="related-content-media isolate">
                                  <CardBackgroundPhoto src={getPageImage("/alte-cursuri-pentru-copii/cursuri-de-dezvoltare-personala-copii/creioane-si-culori/")} />
                                  <h3>
                                    {"Creioane și culori"}
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Cursuri Pro Erudio"}
                                  </span>
                                  <p>{"Descoperă cursul de desen și pictură în care copiii învață tehnici de lucru și își exprimă ideile și emoțiile prin imagini."}</p>
                                  <span className={"related-content-action"}>
                                    {"Vezi cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a href={"/alte-cursuri-pentru-copii/cursuri-de-dezvoltare-personala-copii/planeta-animalelor/"} className={"related-content-card"}>
                                <div className="related-content-media isolate">
                                  <CardBackgroundPhoto src={getPageImage("/alte-cursuri-pentru-copii/cursuri-de-dezvoltare-personala-copii/planeta-animalelor/")} />
                                  <h3>
                                    {"Planeta animalelor"}
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Cursuri Pro Erudio"}
                                  </span>
                                  <p>{"Copiii explorează lumea animalelor și își dezvoltă curiozitatea și abilitățile de colaborare prin activități de grup."}</p>
                                  <span className={"related-content-action"}>
                                    {"Vezi cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a href={"/alte-cursuri-pentru-copii/proiectul-arta/clubul-iubeste-arta/"} className={"related-content-card"} hidden={true}>
                                <div className="related-content-media isolate">
                                  <CardBackgroundPhoto src={getPageImage("/alte-cursuri-pentru-copii/proiectul-arta/clubul-iubeste-arta/")} />
                                  <h3>
                                    {"Clubul Iubeste ARTA"}
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Cursuri Pro Erudio"}
                                  </span>
                                  <p>{"Citește despre clubul în care copiii descoperă arta, experimentează tehnici de lucru și își prezintă proiectele proprii."}</p>
                                  <span className={"related-content-action"}>
                                    {"Vezi cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a href={"/alte-cursuri-pentru-copii/proiectul-arta/"} className={"related-content-card"} hidden={true}>
                                <div className="related-content-media isolate">
                                  <CardBackgroundPhoto src={getPageImage("/alte-cursuri-pentru-copii/proiectul-arta/")} />
                                  <h3>
                                    {"Proiectul ARTA"}
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Cursuri Pro Erudio"}
                                  </span>
                                  <p>{"Descoperă activitățile Proiectului ARTA, unde copiii lucrează cu materiale și tehnici creative și învață să colaboreze."}</p>
                                  <span className={"related-content-action"}>
                                    {"Vezi cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a href={"/alte-cursuri-pentru-copii/proiectul-arta/cutiuta-magica/"} className={"related-content-card"} hidden={true}>
                                <div className="related-content-media isolate">
                                  <CardBackgroundPhoto src={getPageImage("/alte-cursuri-pentru-copii/proiectul-arta/cutiuta-magica/")} />
                                  <h3>
                                    {"Cutiuța magică"}
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Cursuri Pro Erudio"}
                                  </span>
                                  <p>{"Un curs în care copiii își folosesc imaginația și creează obiecte din hârtie, lipici, sfoară și alte materiale."}</p>
                                  <span className={"related-content-action"}>
                                    {"Vezi cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a href={"/alte-cursuri-pentru-copii/proiectul-arta/pictaaam/"} className={"related-content-card"} hidden={true}>
                                <div className="related-content-media isolate">
                                  <CardBackgroundPhoto src={getPageImage("/alte-cursuri-pentru-copii/proiectul-arta/pictaaam/")} />
                                  <h3>
                                    {"Pictăăăm"}
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Cursuri Pro Erudio"}
                                  </span>
                                  <p>{"Află cum cursul Pictăăăm îi invită pe copii să exploreze pictura, să folosească materiale diferite și să își exprime ideile artistic."}</p>
                                  <span className={"related-content-action"}>
                                    {"Vezi cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                            </div>
                            <div className={"card-grid-more"}>
                              <button type={"button"} className={"grid-more-button"} aria-controls={"card-grid-0"} aria-expanded={"false"} data-expand-card-grid={"true"}>
                                {"Vezi mai mult"}
                              </button>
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
