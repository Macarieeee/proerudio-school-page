import { ResponsivePhoto } from '@/components/ResponsivePhoto';
import heroImage640w from '@/assets/optimized/0bf537be440946-640w.webp';
import heroImage1280w from '@/assets/optimized/0bf537be440946-1280w.webp';
import { ContentHeading, ArticleIntroduction } from '@/components/ContentPresentation';
import { Sun as ContentSunIcon } from 'lucide-react';
import englishCategoryImage from '@/assets/english-summer-directory.webp';
import { getPageImage } from '@/lib/page-images';
import germanCategoryImage from '@/assets/optimized/2d7306bcf9d7ee-1920w.webp';
import personalDevelopmentCategoryImage from '@/assets/summer-personal-development-card.webp';
import heroImage from '@/assets/optimized/0bf537be440946-1800w.webp';
import ContentPageLayout from '@/components/ContentPageLayout';

export default function Page() {
  return <ContentPageLayout bodyClass="detail-page-body bg-muted/35 py-16 md:py-24" hero={
    <section className={"desktop-page-hero page-hero relative isolate overflow-hidden bg-foreground text-background"}>
      <ResponsivePhoto variant="hero" srcSet={`${heroImage640w} 640w, ${heroImage1280w} 1280w, ${heroImage} 1800w`} sizes="100vw" src={heroImage} alt={""} className={"absolute inset-0 h-full w-full object-cover"} />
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
          {"Cursuri de vară"}
        </h1>
      </div>
    </section>
  }>
    <article className="page-content min-w-0 rounded-2xl border bg-card p-6 shadow-sm md:p-10 structured-content content-theme-teal">
      <section className={"mobile-page-intro"} aria-label={"Cursuri de vară"}>
        <img loading="lazy" src={"/media/2a73b8fc66200edd2401.webp"} alt={"Cursuri de vară"} decoding={"async"} />
        <h1>
          {"Cursuri de vară"}
        </h1>
      </section>
      <div>
        <div itemProp={"mainContentOfPage"}>
          <div data-id={"133"}></div>
          <section>
            <div>
              <div>
                <div>
                  <div data-vc-full-width={"true"} data-vc-full-width-temp={"true"} data-vc-full-width-init={"false"} data-vc-stretch-content={"true"}>
                    <div>
                      <div>
                        <div>
                          <div>
                            <div className={"summer-course-posters"}>
                              <figure className={"original-intro-image"}>
                                <div>

                                </div>
                              </figure>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div></div>
                  <div data-vc-full-width={"true"} data-vc-full-width-temp={"true"} data-vc-full-width-init={"false"} data-vc-stretch-content={"true"}>
                    <div>
                      <div>
                        <div>
                          <div></div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div></div>
                  <div>
                    <div>
                      <div>
                        <div>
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
                                      <ContentHeading as="h2" icon={ContentSunIcon}>
                                        {"Cursuri de vară "}
                                        <span>
                                          {"Pro Erudio"}
                                        </span>
                                      </ContentHeading>
                                      <ContentHeading as="h3" icon={ContentSunIcon} style={{ fontSize: "1.125rem" }}>
                                        {"MAKE THE MOST OF YOUR SUMMER"}
                                      </ContentHeading>
                                      <ArticleIntroduction title={"Cursuri de vară"} label={"Experiențe de vacanță"} icon={ContentSunIcon}><p>
                                        <span>
                                          {"Pentru copiii care nu și-au făcut încă planuri de vacanță, dar și pentru copiii care vor o vacanță activă alături de noi, vă invităm la cursuri de vară intensive. Ne vom distra, ne vom face prieteni noi, vom afla informații diverse despre ceea ce ne interesează și, mai presus de toate, nu vom lăsa lunile de vară să șteargă nimic din ce am acumulat cu spor în timpul cursurilor de an."}
                                        </span>
                                      </p></ArticleIntroduction>
                                      <p>
                                        <span>
                                          <strong>
                                            {"ANUL ACESTA DISTRAC"}
                                          </strong>
                                          <strong>
                                            {"ȚIA SE EXTINDE ȘI ÎN MEDIUL ONLINE, UNDE VĂ AȘTEPTĂM ȘI CU PROPUNERI NOI DE CURSURI!"}
                                          </strong>
                                        </span>
                                      </p>
                                      <p>
                                        <strong>
                                          {"Vara se preconizează plină de activități și nu găsiți o perioadă în care copilul să fie disponibil toată săptămâna sau două săptămâni consecutive? Nicio problemă! Puteți achiziona pachete de 5 sau 10 ședințe și copilul va participa la ce cursuri sunt în derulare atunci când este în oraș. Important este să păstreze legătura cu activitățile academice și în timpul verii, chit că într-o manieră mai jucăușă."}
                                        </strong>
                                      </p>
                                      <p>
                                        <span>
                                          <strong>
                                            <span>
                                              {"Toamna ne va găsi mai energici, mai informați și mai pregătiți pentru începerea unui nou an școlar."}
                                            </span>
                                          </strong>
                                        </span>
                                      </p>
                                      <ContentHeading as="h3" icon={ContentSunIcon}>
                                        {"Nou! Avem și cursuri de vară disponibile online."}
                                      </ContentHeading>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div>
                              <div>
                                <div></div>
                              </div>
                            </div>
                          </div>
                          <div>
                            <div>
                              <div>
                                <div>
                                  <div>
                                    <div className={"registration-course-grid summer-category-grid"}>
                                      <a href={"/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/"} className={"registration-course-card"}>
                                        <div className={"registration-course-media"}>
                                          <ResponsivePhoto variant="card" alt="" src={englishCategoryImage} />
                                        </div>
                                        <div className={"registration-course-body"}>
                                          <h3>
                                            {"Cursuri de vară de limba engleză"}
                                          </h3>
                                          <span className={"registration-course-action"}>
                                            {"Descoperă cursurile →"}
                                          </span>
                                        </div>
                                      </a>
                                      <a href={"/cursuri-de-vara/cursuri-de-vara-in-limba-germana/"} className={"registration-course-card"}>
                                        <div className={"registration-course-media"}>
                                          <ResponsivePhoto variant="card" alt="" src={germanCategoryImage} />
                                        </div>
                                        <div className={"registration-course-body"}>
                                          <h3>
                                            {"Cursuri de vară de limba germană"}
                                          </h3>
                                          <span className={"registration-course-action"}>
                                            {"Descoperă cursurile →"}
                                          </span>
                                        </div>
                                      </a>
                                      <a href={"/cursuri-de-vara/cursuri-de-vara-de-dezvoltare-personala/"} className={"registration-course-card"}>
                                        <div className={"registration-course-media"}>
                                          <ResponsivePhoto variant="card" alt="" src={personalDevelopmentCategoryImage} />
                                        </div>
                                        <div className={"registration-course-body"}>
                                          <h3>
                                            {"Cursuri de vară de dezvoltare personală"}
                                          </h3>
                                          <span className={"registration-course-action"}>
                                            {"Descoperă cursurile →"}
                                          </span>
                                        </div>
                                      </a>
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
                    </div>
                  </div>
                  <div>
                    <div>
                      <div>
                        <div>
                          <div>
                            <div>
                              <ContentHeading as="h2" icon={ContentSunIcon}>
                                {"Cursuri disponibile "}
                                <span>
                                  {"online"}
                                </span>
                              </ContentHeading>
                            </div>
                          </div>
                          <div>
                            <div className={"registration-course-grid"} id={"card-grid-1"}>
                              <a className={"registration-course-card"} href={"/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/storytime-copii-4-7-ani/"}>
                                <div className={"registration-course-media"}>
                                  <ResponsivePhoto variant="card" src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/storytime-copii-4-7-ani/")} alt={"Storytime! - Copii 4–7 ani"} loading={"lazy"} decoding={"async"} />
                                </div>
                                <div className={"registration-course-body"}>
                                  <h3>
                                    <strong>{"Storytime!"}</strong>{" – Copii 4–7 ani"}
                                  </h3>
                                  <span className={"registration-course-action"}>
                                    {"Descoperă cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a className={"registration-course-card"} href={"/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/storytime-copii-8-11-ani/"}>
                                <div className={"registration-course-media"}>
                                  <ResponsivePhoto variant="card" src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/storytime-copii-8-11-ani/")} alt={"Storytime! - Copii 8–11 ani"} loading={"lazy"} decoding={"async"} />
                                </div>
                                <div className={"registration-course-body"}>
                                  <h3>
                                    <strong>{"Storytime!"}</strong>{" – Copii 8–11 ani"}
                                  </h3>
                                  <span className={"registration-course-action"}>
                                    {"Descoperă cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a className={"registration-course-card"} href={"/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/english-through-songs-copii-9-12-ani/"}>
                                <div className={"registration-course-media"}>
                                  <ResponsivePhoto variant="card" src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/english-through-songs-copii-9-12-ani/")} alt={"English through Songs Copii 9–12 ani"} loading={"lazy"} decoding={"async"} />
                                </div>
                                <div className={"registration-course-body"}>
                                  <h3>
                                    <strong>{"English through Songs"}</strong>{" Copii 9–12 ani"}
                                  </h3>
                                  <span className={"registration-course-action"}>
                                    {"Descoperă cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a className={"registration-course-card"} href={"/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/english-over-a-glass-of-lemonade-copii-13-18-ani/"}>
                                <div className={"registration-course-media"}>
                                  <ResponsivePhoto variant="card" src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/english-over-a-glass-of-lemonade-copii-13-18-ani/")} alt={"Find Your Voice - Copii 13–18 ani"} loading={"lazy"} decoding={"async"} />
                                </div>
                                <div className={"registration-course-body"}>
                                  <h3>
                                    <strong>{"Find Your Voice"}</strong>{" – Copii 13–18 ani"}
                                  </h3>
                                  <span className={"registration-course-action"}>
                                    {"Descoperă cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a className={"registration-course-card"} href={"/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/cinematics-copii-13-18-ani/"}>
                                <div className={"registration-course-media"}>
                                  <ResponsivePhoto variant="card" src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/cinematics-copii-13-18-ani/")} alt={"Cinematics - Copii 13–18 ani"} loading={"lazy"} decoding={"async"} />
                                </div>
                                <div className={"registration-course-body"}>
                                  <h3>
                                    <strong>{"Cinematics"}</strong>{" – Copii 13–18 ani"}
                                  </h3>
                                  <span className={"registration-course-action"}>
                                    {"Descoperă cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a className={"registration-course-card"} href={"/cursuri-de-vara/cursuri-de-vara-in-limba-germana/deutsch-durch-geschichten-1-copii-8-11-ani/"}>
                                <div className={"registration-course-media"}>
                                  <ResponsivePhoto variant="card" src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-germana/deutsch-durch-geschichten-1-copii-8-11-ani/")} alt={"Deutsch durch Geschichten - Copii 6–9 ani"} loading={"lazy"} decoding={"async"} />
                                </div>
                                <div className={"registration-course-body"}>
                                  <h3>
                                    <strong>{"Deutsch durch Geschichten"}</strong>{" – Copii 6–9 ani"}
                                  </h3>
                                  <span className={"registration-course-action"}>
                                    {"Descoperă cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a className={"registration-course-card"} href={"/cursuri-de-vara/alte-cursuri-de-vara/hola-spaniola/"} hidden={true}>
                                <div className={"registration-course-media"}>
                                  <ResponsivePhoto variant="card" src={getPageImage("/cursuri-de-vara/alte-cursuri-de-vara/hola-spaniola/")} alt={"Hola Spaniola!"} loading={"lazy"} decoding={"async"} />
                                </div>
                                <div className={"registration-course-body"}>
                                  <h3>
                                    <strong>{"Hola Spaniola!"}</strong>
                                  </h3>
                                  <span className={"registration-course-action"}>
                                    {"Descoperă cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a className={"registration-course-card"} href={"/love-gaming-learn-english/"} hidden={true}>
                                <div className={"registration-course-media"}>
                                  <ResponsivePhoto variant="card" src={getPageImage("/love-gaming-learn-english/")} alt={"LOVE GAMING? Learn English!"} loading={"lazy"} decoding={"async"} />
                                </div>
                                <div className={"registration-course-body"}>
                                  <h3>
                                    {"LOVE GAMING? Learn English!"}
                                  </h3>
                                  <span className={"registration-course-action"}>
                                    {"Descoperă cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a className={"registration-course-card"} href={"/english-summer-courses/"} hidden={true}>
                                <div className={"registration-course-media"}>
                                  <ResponsivePhoto variant="card" src={getPageImage("/english-summer-courses/")} alt={"English Summer Courses"} loading={"lazy"} decoding={"async"} />
                                </div>
                                <div className={"registration-course-body"}>
                                  <h3>
                                    {"English Summer Courses"}
                                  </h3>
                                  <span className={"registration-course-action"}>
                                    {"Descoperă cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a className={"registration-course-card"} href={"/apprendre-en-samusant/"} hidden={true}>
                                <div className={"registration-course-media"}>
                                  <ResponsivePhoto variant="card" src={getPageImage("/apprendre-en-samusant/")} alt={"Apprendre en s\\'amusant"} loading={"lazy"} decoding={"async"} />
                                </div>
                                <div className={"registration-course-body"}>
                                  <h3>
                                    {"Apprendre en s’amusant"}
                                  </h3>
                                  <span className={"registration-course-action"}>
                                    {"Descoperă cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a className={"registration-course-card"} href={"/be-your-own-kind-of-beautiful/"} hidden={true}>
                                <div className={"registration-course-media"}>
                                  <ResponsivePhoto variant="card" src={getPageImage("/be-your-own-kind-of-beautiful/")} alt={"Be your own kind of beautiful!"} loading={"lazy"} decoding={"async"} />
                                </div>
                                <div className={"registration-course-body"}>
                                  <h3>
                                    {"Be your own kind of beautiful!"}
                                  </h3>
                                  <span className={"registration-course-action"}>
                                    {"Descoperă cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a className={"registration-course-card"} href={"/animal-kingdom/"} hidden={true}>
                                <div className={"registration-course-media"}>
                                  <ResponsivePhoto variant="card" src={getPageImage("/animal-kingdom/")} alt={"Animal Kingdom"} loading={"lazy"} decoding={"async"} />
                                </div>
                                <div className={"registration-course-body"}>
                                  <h3>
                                    <strong>{"Animal Kingdom"}</strong>
                                  </h3>
                                  <span className={"registration-course-action"}>
                                    {"Descoperă cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a className={"registration-course-card"} href={"/tomorrows-leaders/"} hidden={true}>
                                <div className={"registration-course-media"}>
                                  <ResponsivePhoto variant="card" src={getPageImage("/tomorrows-leaders/")} alt={"Tomorrow’s Leaders"} loading={"lazy"} decoding={"async"} />
                                </div>
                                <div className={"registration-course-body"}>
                                  <h3>
                                    {"Tomorrow’s Leaders"}
                                  </h3>
                                  <span className={"registration-course-action"}>
                                    {"Descoperă cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a className={"registration-course-card"} href={"/cursuri-de-vara/alte-cursuri-de-vara/japonia-cool/"} hidden={true}>
                                <div className={"registration-course-media"}>
                                  <ResponsivePhoto variant="card" src={getPageImage("/cursuri-de-vara/alte-cursuri-de-vara/japonia-cool/")} alt={"Japonia Cool - Introducere în limba și cultura japoneză"} loading={"lazy"} decoding={"async"} />
                                </div>
                                <div className={"registration-course-body"}>
                                  <h3>
                                    {"Japonia Cool – Introducere în limba și cultura japoneză"}
                                  </h3>
                                  <span className={"registration-course-action"}>
                                    {"Descoperă cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a className={"registration-course-card"} href={"/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/english-summer-boost/"} hidden={true}>
                                <div className={"registration-course-media"}>
                                  <ResponsivePhoto variant="card" src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/english-summer-boost/")} alt={"ENGLISH SUMMER BOOST - Pregătire pentru examenele Cambridge"} loading={"lazy"} decoding={"async"} />
                                </div>
                                <div className={"registration-course-body"}>
                                  <h3>
                                    {"ENGLISH SUMMER BOOST – Pregătire pentru examenele Cambridge"}
                                  </h3>
                                  <span className={"registration-course-action"}>
                                    {"Descoperă cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                            </div>
                            <div className={"card-grid-more"}>
                              <button type={"button"} className={"grid-more-button"} aria-controls={"card-grid-1"} aria-expanded={"false"} data-expand-card-grid={"true"}>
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
                        <div>
                          <div>
                            <div>
                              <ContentHeading as="h2" icon={ContentSunIcon}>
                                {"Toate cursurile de vară Pro Erudio"}
                              </ContentHeading>
                            </div>
                          </div>
                          <div>
                            <div className={"registration-course-grid"} id={"card-grid-2"}>
                              <a className={"registration-course-card"} href={"/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/puppet-theatre-copii-4-6-ani/"}>
                                <div className={"registration-course-media"}>
                                  <ResponsivePhoto variant="card" src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/puppet-theatre-copii-4-6-ani/")} alt={"Puppet Theatre - Copii 6–8 ani"} loading={"lazy"} decoding={"async"} />
                                </div>
                                <div className={"registration-course-body"}>
                                  <h3>
                                    <strong>{"Puppet Theatre"}</strong>{" – Copii 6–8 ani"}
                                  </h3>
                                  <span className={"registration-course-action"}>
                                    {"Descoperă cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a className={"registration-course-card"} href={"/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/storytime-copii-4-7-ani/"}>
                                <div className={"registration-course-media"}>
                                  <ResponsivePhoto variant="card" src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/storytime-copii-4-7-ani/")} alt={"Storytime! - Copii 4–7 ani"} loading={"lazy"} decoding={"async"} />
                                </div>
                                <div className={"registration-course-body"}>
                                  <h3>
                                    <strong>{"Storytime!"}</strong>{" – Copii 4–7 ani"}
                                  </h3>
                                  <span className={"registration-course-action"}>
                                    {"Descoperă cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a className={"registration-course-card"} href={"/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/storytime-copii-8-11-ani/"}>
                                <div className={"registration-course-media"}>
                                  <ResponsivePhoto variant="card" src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/storytime-copii-8-11-ani/")} alt={"Storytime! - Copii 8–11 ani"} loading={"lazy"} decoding={"async"} />
                                </div>
                                <div className={"registration-course-body"}>
                                  <h3>
                                    <strong>{"Storytime!"}</strong>{" – Copii 8–11 ani"}
                                  </h3>
                                  <span className={"registration-course-action"}>
                                    {"Descoperă cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a className={"registration-course-card"} href={"/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/be-dramatic-copii-9-12-ani/"}>
                                <div className={"registration-course-media"}>
                                  <ResponsivePhoto variant="card" src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/be-dramatic-copii-9-12-ani/")} alt={"Be DRAMAtic! - Copii 9–12 ani"} loading={"lazy"} decoding={"async"} />
                                </div>
                                <div className={"registration-course-body"}>
                                  <h3>
                                    <strong>{"Be DRAMAtic!"}</strong>{" – Copii 9–12 ani"}
                                  </h3>
                                  <span className={"registration-course-action"}>
                                    {"Descoperă cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a className={"registration-course-card"} href={"/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/english-through-songs-copii-9-12-ani/"}>
                                <div className={"registration-course-media"}>
                                  <ResponsivePhoto variant="card" src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/english-through-songs-copii-9-12-ani/")} alt={"English through Songs Copii 9–12 ani"} loading={"lazy"} decoding={"async"} />
                                </div>
                                <div className={"registration-course-body"}>
                                  <h3>
                                    <strong>{"English through Songs"}</strong>{" Copii 9–12 ani"}
                                  </h3>
                                  <span className={"registration-course-action"}>
                                    {"Descoperă cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a className={"registration-course-card"} href={"/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/english-over-a-glass-of-lemonade-copii-13-18-ani/"}>
                                <div className={"registration-course-media"}>
                                  <ResponsivePhoto variant="card" src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/english-over-a-glass-of-lemonade-copii-13-18-ani/")} alt={"Find Your Voice - Copii 13–18 ani"} loading={"lazy"} decoding={"async"} />
                                </div>
                                <div className={"registration-course-body"}>
                                  <h3>
                                    <strong>{"Find Your Voice"}</strong>{" – Copii 13–18 ani"}
                                  </h3>
                                  <span className={"registration-course-action"}>
                                    {"Descoperă cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a className={"registration-course-card"} href={"/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/cinematics-copii-13-18-ani/"} hidden={true}>
                                <div className={"registration-course-media"}>
                                  <ResponsivePhoto variant="card" src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/cinematics-copii-13-18-ani/")} alt={"Cinematics - Copii 13–18 ani"} loading={"lazy"} decoding={"async"} />
                                </div>
                                <div className={"registration-course-body"}>
                                  <h3>
                                    <strong>{"Cinematics"}</strong>{" – Copii 13–18 ani"}
                                  </h3>
                                  <span className={"registration-course-action"}>
                                    {"Descoperă cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a className={"registration-course-card"} href={"/cursuri-de-vara/cursuri-de-vara-in-limba-germana/deutsch-durch-geschichten-1-copii-8-11-ani/"} hidden={true}>
                                <div className={"registration-course-media"}>
                                  <ResponsivePhoto variant="card" src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-germana/deutsch-durch-geschichten-1-copii-8-11-ani/")} alt={"Deutsch durch Geschichten - Copii 6–9 ani"} loading={"lazy"} decoding={"async"} />
                                </div>
                                <div className={"registration-course-body"}>
                                  <h3>
                                    <strong>{"Deutsch durch Geschichten"}</strong>{" – Copii 6–9 ani"}
                                  </h3>
                                  <span className={"registration-course-action"}>
                                    {"Descoperă cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a className={"registration-course-card"} href={"/cursuri-de-vara/cursuri-de-vara-in-limba-germana/deutsch-durch-geschichten-2-copii-8-11-ani/"} hidden={true}>
                                <div className={"registration-course-media"}>
                                  <ResponsivePhoto variant="card" src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-germana/deutsch-durch-geschichten-2-copii-8-11-ani/")} alt={"Deutsch durch Geschichten - Copii 9–11 ani"} loading={"lazy"} decoding={"async"} />
                                </div>
                                <div className={"registration-course-body"}>
                                  <h3>
                                    <strong>{"Deutsch durch Geschichten"}</strong>{" – Copii 9–11 ani"}
                                  </h3>
                                  <span className={"registration-course-action"}>
                                    {"Descoperă cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a className={"registration-course-card"} href={"/cursuri-de-vara/cursuri-de-vara-in-limba-germana/sprechen-sie-deutsch-copii-5-8-ani/"} hidden={true}>
                                <div className={"registration-course-media"}>
                                  <ResponsivePhoto variant="card" src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-germana/sprechen-sie-deutsch-copii-5-8-ani/")} alt={"Sprechen Sie Deutsch? - Copii 5–8 ani"} loading={"lazy"} decoding={"async"} />
                                </div>
                                <div className={"registration-course-body"}>
                                  <h3>
                                    <strong>{"Sprechen Sie Deutsch?"}</strong>{" – Copii 5–8 ani"}
                                  </h3>
                                  <span className={"registration-course-action"}>
                                    {"Descoperă cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a className={"registration-course-card"} href={"/cursuri-de-vara/cursuri-de-vara-in-limba-germana/sprechen-sie-deutsch-copii-9-13-ani/"} hidden={true}>
                                <div className={"registration-course-media"}>
                                  <ResponsivePhoto variant="card" src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-germana/sprechen-sie-deutsch-copii-9-13-ani/")} alt={"Sprechen und Schreiben Sie Deutsch? - Copii 9–13 ani"} loading={"lazy"} decoding={"async"} />
                                </div>
                                <div className={"registration-course-body"}>
                                  <h3>
                                    <strong>{"Sprechen und Schreiben Sie Deutsch?"}</strong>{" – Copii 9–13 ani"}
                                  </h3>
                                  <span className={"registration-course-action"}>
                                    {"Descoperă cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a className={"registration-course-card"} href={"/cursuri-de-vara/cursuri-de-vara-in-limba-romana-si-engleza/the-earth-is-alive-copii-6-10-ani/"} hidden={true}>
                                <div className={"registration-course-media"}>
                                  <ResponsivePhoto variant="card" src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-romana-si-engleza/the-earth-is-alive-copii-6-10-ani/")} alt={"The Earth Is Alive - Copii 6–10 ani"} loading={"lazy"} decoding={"async"} />
                                </div>
                                <div className={"registration-course-body"}>
                                  <h3>
                                    <strong>{"The Earth Is Alive"}</strong>{" – Copii 6–10 ani"}
                                  </h3>
                                  <span className={"registration-course-action"}>
                                    {"Descoperă cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a className={"registration-course-card"} href={"/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/british-games-cursuri-intensive-de-vara/"} hidden={true}>
                                <div className={"registration-course-media"}>
                                  <ResponsivePhoto variant="card" src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/british-games-cursuri-intensive-de-vara/")} alt={"british-games"} loading={"lazy"} decoding={"async"} />
                                </div>
                                <div className={"registration-course-body"}>
                                  <h3>
                                    <strong>{"British Games"}</strong>{" – cursuri intensive de vară"}
                                  </h3>
                                  <span className={"registration-course-action"}>
                                    {"Descoperă cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a className={"registration-course-card"} href={"/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/dig-into-reading/"} hidden={true}>
                                <div className={"registration-course-media"}>
                                  <ResponsivePhoto variant="card" src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/dig-into-reading/")} alt={"Dig into Reading"} loading={"lazy"} decoding={"async"} />
                                </div>
                                <div className={"registration-course-body"}>
                                  <h3>
                                    <strong>{"Dig into Reading"}</strong>
                                  </h3>
                                  <span className={"registration-course-action"}>
                                    {"Descoperă cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a className={"registration-course-card"} href={"/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/a-world-of-words-2/"} hidden={true}>
                                <div className={"registration-course-media"}>
                                  <ResponsivePhoto variant="card" src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/a-world-of-words-2/")} alt={"A World Of Words 2"} loading={"lazy"} decoding={"async"} />
                                </div>
                                <div className={"registration-course-body"}>
                                  <h3>
                                    <strong>{"A World Of Words"}</strong>{" 2"}
                                  </h3>
                                  <span className={"registration-course-action"}>
                                    {"Descoperă cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a className={"registration-course-card"} href={"/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/head-for-exams-copii-13-18-ani/"} hidden={true}>
                                <div className={"registration-course-media"}>
                                  <ResponsivePhoto variant="card" src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/head-for-exams-copii-13-18-ani/")} alt={"Head for Exams - Copii 13–18 ani"} loading={"lazy"} decoding={"async"} />
                                </div>
                                <div className={"registration-course-body"}>
                                  <h3>
                                    <strong>{"Head for Exams"}</strong>{" – Copii 13–18 ani"}
                                  </h3>
                                  <span className={"registration-course-action"}>
                                    {"Descoperă cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a className={"registration-course-card"} href={"/summer-school-perfect-fit/"} hidden={true}>
                                <div className={"registration-course-media"}>
                                  <ResponsivePhoto variant="card" src={getPageImage("/summer-school-perfect-fit/")} alt={"Summer School PERFECT FIT"} loading={"lazy"} decoding={"async"} />
                                </div>
                                <div className={"registration-course-body"}>
                                  <h3>
                                    <strong>{"Summer School PERFECT FIT"}</strong>
                                  </h3>
                                  <span className={"registration-course-action"}>
                                    {"Descoperă cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a className={"registration-course-card"} href={"/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/arts-and-crafts/"} hidden={true}>
                                <div className={"registration-course-media"}>
                                  <ResponsivePhoto variant="card" src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/arts-and-crafts/")} alt={"Arts and Crafts"} loading={"lazy"} decoding={"async"} />
                                </div>
                                <div className={"registration-course-body"}>
                                  <h3>
                                    {"Arts and Crafts"}
                                  </h3>
                                  <span className={"registration-course-action"}>
                                    {"Descoperă cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a className={"registration-course-card"} href={"/love-gaming-learn-english/"} hidden={true}>
                                <div className={"registration-course-media"}>
                                  <ResponsivePhoto variant="card" src={getPageImage("/love-gaming-learn-english/")} alt={"LOVE GAMING? Learn English!"} loading={"lazy"} decoding={"async"} />
                                </div>
                                <div className={"registration-course-body"}>
                                  <h3>
                                    {"LOVE GAMING? Learn English!"}
                                  </h3>
                                  <span className={"registration-course-action"}>
                                    {"Descoperă cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a className={"registration-course-card"} href={"/english-summer-courses/"} hidden={true}>
                                <div className={"registration-course-media"}>
                                  <ResponsivePhoto variant="card" src={getPageImage("/english-summer-courses/")} alt={"English Summer Courses"} loading={"lazy"} decoding={"async"} />
                                </div>
                                <div className={"registration-course-body"}>
                                  <h3>
                                    {"English Summer Courses"}
                                  </h3>
                                  <span className={"registration-course-action"}>
                                    {"Descoperă cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a className={"registration-course-card"} href={"/apprendre-en-samusant/"} hidden={true}>
                                <div className={"registration-course-media"}>
                                  <ResponsivePhoto variant="card" src={getPageImage("/apprendre-en-samusant/")} alt={"Apprendre en s\\'amusant"} loading={"lazy"} decoding={"async"} />
                                </div>
                                <div className={"registration-course-body"}>
                                  <h3>
                                    {"Apprendre en s’amusant"}
                                  </h3>
                                  <span className={"registration-course-action"}>
                                    {"Descoperă cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a className={"registration-course-card"} href={"/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/happy-confident-me/"} hidden={true}>
                                <div className={"registration-course-media"}>
                                  <ResponsivePhoto variant="card" src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/happy-confident-me/")} alt={"Happy Confident Me"} loading={"lazy"} decoding={"async"} />
                                </div>
                                <div className={"registration-course-body"}>
                                  <h3>
                                    {"Happy Confident Me"}
                                  </h3>
                                  <span className={"registration-course-action"}>
                                    {"Descoperă cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a className={"registration-course-card"} href={"/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/a-world-of-words/"} hidden={true}>
                                <div className={"registration-course-media"}>
                                  <ResponsivePhoto variant="card" src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/a-world-of-words/")} alt={"A World Of Words"} loading={"lazy"} decoding={"async"} />
                                </div>
                                <div className={"registration-course-body"}>
                                  <h3>
                                    <strong>{"A World Of Words"}</strong>
                                  </h3>
                                  <span className={"registration-course-action"}>
                                    {"Descoperă cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a className={"registration-course-card"} href={"/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/english-summer-boost/"} hidden={true}>
                                <div className={"registration-course-media"}>
                                  <ResponsivePhoto variant="card" src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/english-summer-boost/")} alt={"ENGLISH SUMMER BOOST - Pregătire pentru examenele Cambridge"} loading={"lazy"} decoding={"async"} />
                                </div>
                                <div className={"registration-course-body"}>
                                  <h3>
                                    {"ENGLISH SUMMER BOOST – Pregătire pentru examenele Cambridge"}
                                  </h3>
                                  <span className={"registration-course-action"}>
                                    {"Descoperă cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a className={"registration-course-card"} href={"/cursuri-de-vara/editors-club/"} hidden={true}>
                                <div className={"registration-course-media"}>
                                  <ResponsivePhoto variant="card" src={getPageImage("/cursuri-de-vara/editors-club/")} alt={"Editors’ Club"} loading={"lazy"} decoding={"async"} />
                                </div>
                                <div className={"registration-course-body"}>
                                  <h3>
                                    {"Editors’ Club"}
                                  </h3>
                                  <span className={"registration-course-action"}>
                                    {"Descoperă cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a className={"registration-course-card"} href={"/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/calatorie-in-pasi-de-dans/"} hidden={true}>
                                <div className={"registration-course-media"}>
                                  <ResponsivePhoto variant="card" src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/calatorie-in-pasi-de-dans/")} alt={"Călătorie în jurul lumii în pași de dans!"} loading={"lazy"} decoding={"async"} />
                                </div>
                                <div className={"registration-course-body"}>
                                  <h3>
                                    {"Călătorie în jurul lumii în pași de dans!"}
                                  </h3>
                                  <span className={"registration-course-action"}>
                                    {"Descoperă cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                            </div>
                            <div className={"card-grid-more"}>
                              <button type={"button"} className={"grid-more-button"} aria-controls={"card-grid-2"} aria-expanded={"false"} data-expand-card-grid={"true"}>
                                {"Vezi mai mult"}
                              </button>
                            </div>
                          </div>
                        </div>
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
