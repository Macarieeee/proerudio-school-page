import { ResponsivePhoto } from '@/components/ResponsivePhoto';
import { ArticleIntroduction, ContentHeading } from '@/components/ContentPresentation';
import { Sun as ContentSunIcon } from 'lucide-react';
import ContentPageLayout from '@/components/ContentPageLayout';


export default function Page() {
  return <ContentPageLayout bodyClass="detail-page-body bg-muted/35 py-16 md:py-24" hero={
    <section className={"desktop-page-hero page-hero relative isolate overflow-hidden bg-foreground text-background"}>
      <ResponsivePhoto variant="hero" src={"/media/ffd75b478ed94f8a928f.webp"} srcSet={`${import.meta.env.BASE_URL}media/16b69b7998c92f1cc64d.webp 640w, ${import.meta.env.BASE_URL}media/ffd75b478ed94f8a928f.webp 1200w`} sizes="100vw" alt={""} className={"absolute inset-0 h-full w-full object-cover"} />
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
          <strong>Summer Fun with My Favourite Teacher</strong>
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-background/90 md:text-xl">
          Curs de vară de limba engleză pentru copii de 5–12 ani.
        </p>
      </div>
    </section>
  }>
    <article className="page-content min-w-0 rounded-2xl border bg-card p-6 shadow-sm md:p-10 structured-content content-theme-teal">
      <section className={"mobile-page-intro"} aria-label={"Summer Fun with My Favourite Teacher"}>
        <img loading="lazy" src={"/media/ffd75b478ed94f8a928f.webp"} alt={"Summer Fun with My Favourite Teacher"} decoding={"async"} />
        <h1>
          <strong>Summer Fun with My Favourite Teacher</strong>
        </h1>
        <p>
          Curs de vară de limba engleză pentru copii de 5–12 ani.
        </p>
      </section>
      <div>
        <div itemProp={"mainContentOfPage"}>
          <div data-id={"13029"}></div>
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
                        </div>
                      </div>
                    </div>
                  </div>
                  <div>
                    <div>
                      <div>
                        <div>
                          <div>
                            <figure>
                              <div>

                              </div>
                            </figure>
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

                            </div>
                          </div>
                          <div>
                            <div>
                              <ArticleIntroduction title={"Summer Fun with My Favourite Teacher"} label={"Experiențe de vacanță"} icon={ContentSunIcon}><p>{"V-a spus vreodată fiul/fiica dumneavoastră că îi este dor de “doamna de engleză” în timpul vacanței de vară? Și nouă ne este dor de ei! De aceea am lansat programul de vară Summer Fun with My Favourite Teacher, care se va desfășura între 30 iunie și 1 august. Ședințele vor avea loc zilnic, de luni până vineri, orarul exact fiind stabilit în urma înscrierilor, ținând cont și de preferințele dumneavoastră."}</p></ArticleIntroduction>
                              <p>
                                {"În cadrul acestui program, copiii vor avea ocazia să interacționeze cu alți copii de vârste similare într-un cadru relaxat și jucăuș, alături de profesoara aleasă, participând la activități și jocuri în limba engleză. Povești, piese de teatru, activități video, cântece, dansuri, activități creative, competiții și jocuri, proiecte pe echipe, prezentări – posibilitățile sunt nenumărate! Pentru copiii cu vârste cuprinse între 5 și 8 ani, ședința va dura 90 de minute, iar pentru cei între 9 și 12 ani, 120 de minute."}
                              </p>
                            </div>
                          </div>
                          <div>
                            <div>
                              <ContentHeading as="h3" icon={ContentSunIcon}>
                                {"Pachet “1 Week Summer Fun”"}
                              </ContentHeading>
                              <p>
                                {"5 ședințe – 350 lei (ședința de 90 min) / 400 lei (ședința de 2 ore)"}
                              </p>
                              <ContentHeading as="h3" icon={ContentSunIcon}>
                                {"Pachet “2 Weeks Summer Fun”"}
                              </ContentHeading>
                              <p>
                                {"10 ședințe – 600 lei (ședința de 90 min) / 700 lei (ședința de 2 ore)"}
                              </p>
                              <ContentHeading as="h3" icon={ContentSunIcon}>
                                {"Pachet “3 Weeks Summer Fun”"}
                              </ContentHeading>
                              <p>
                                {"15 ședințe – 700 lei (ședința de 90 min) / 800 lei (ședința de 2 ore)"}
                              </p>
                              <p>{"Programul Summer Fun va fi publicat în luna iunie. Este posibil ca anumite profesoare să fie prinse în activitățile de tabără și să nu aibă disponibilitate pentru acest program, deci îi așteptăm pe copii în tabere alături de profesoara preferată."}</p>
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
