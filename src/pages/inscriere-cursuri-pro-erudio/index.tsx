import { ResponsivePhoto } from '@/components/ResponsivePhoto';
import { ContentHeading, ArticleIntroduction } from '@/components/ContentPresentation';
import { MessageCircle as ContentMessageCircleIcon, PencilLine as ContentPencilLineIcon } from 'lucide-react';
import { getPageImage } from "@/lib/page-images";
import CourseRegistrationForm from '@/components/CourseRegistrationForm';
import ContentPageLayout from '@/components/ContentPageLayout';
import heroImage from "@/assets/inscriere-cursuri-pro-erudio.webp";

export default function Page() {
  return <ContentPageLayout bodyClass="detail-page-body bg-muted/35 py-16 md:py-24" hero={
    <section className={"desktop-page-hero page-hero relative isolate overflow-hidden bg-foreground text-background"}>
      <ResponsivePhoto variant="hero" src={heroImage} alt={""} className={"absolute inset-0 h-full w-full object-cover"} />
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
          {"Înscriere la cursurile Pro Erudio"}
        </h1>
      </div>
    </section>
  }>
    <article className="page-content min-w-0 rounded-2xl border bg-card p-6 shadow-sm md:p-10 structured-content content-theme-blue">
      <section className={"mobile-page-intro"} aria-label={"Înscriere la cursurile Pro Erudio"}>
        <img loading="lazy" src={"/media/cf939e77987b6d1e0fe1.webp"} alt={"Înscriere la cursurile Pro Erudio"} decoding={"async"} />
        <h1>
          {"Înscriere la cursurile Pro Erudio"}
        </h1>
      </section>
<CourseRegistrationForm />

      <section aria-labelledby="registration-intro-title" className="mb-10">
        <ContentHeading as="h2" icon={ContentMessageCircleIcon} id="registration-intro-title">Lumea se deschide prin comunicare.</ContentHeading>
        <ArticleIntroduction title={"Înscriere la cursurile Pro Erudio"} icon={ContentPencilLineIcon}><p>O prietenie nouă, o călătorie, un proiect de școală sau o idee împărtășită cu cineva din altă țară — toate încep cu dorința de a ne înțelege. În lumea de astăzi, cunoașterea unei limbi străine îi ajută pe copii să descopere alte culturi, să găsească informații și să își exprime ideile cu încredere.</p></ArticleIntroduction>
        <p>La <strong>Pro Erudio</strong>, oferim cursuri de <strong>engleză, germană, franceză și japoneză</strong>, prin care îi încurajăm pe copii să descopere bucuria de a comunica într-o limbă nouă.</p>
        <p>Învățarea unei limbi străine poate fi mai ușoară atunci când începe devreme: curiozitatea, joaca și dorința de a imita sunete noi îi ajută pe cei mici să învețe firesc. Dar nu este niciodată prea târziu pentru a începe. La orice vârstă, fiecare pas aduce noi posibilități de comunicare.</p>
        <p><strong>Punem accent pe comunicare</strong>, încurajând copiii să pună întrebări, să participe la conversații și să își exprime ideile cu încredere. În același timp, dezvoltăm echilibrat toate abilitățile lingvistice — ascultarea, vorbirea, citirea și scrierea — și acordăm atenție vocabularului, gramaticii și pronunției, pentru o comunicare clară, precisă și corectă.</p>
        <p>Oferiți-i copilului dumneavoastră ocazia de a descoperi lumea printr-o limbă nouă <strong>înscriindu-l la cursurile de limbi străine Pro Erudio!</strong></p>
      </section>
      <div>
        <div itemProp={"mainContentOfPage"}>
          <div data-id={"700"}></div>
          <section>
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
                              <div>
                                <div>
                                  <div>
                                    <div>
                                    </div>
                                  </div>

                                </div>
                              </div>
                            </div>
                          </div>
                          <div>
                            <div>
                              <i></i>
                            </div>
                            <p>
                              {"Locul se consideră ocupat doar după completarea fișei de înscriere / reînscriere și achitarea primei taxe."}
                            </p>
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
                          <ContentHeading as="h2" icon={ContentPencilLineIcon}>
                            {"Cursuri Pro Erudio"}
                          </ContentHeading>
                          <div>
                            <span>
                              <span></span>
                            </span>
                            <span>
                              <span></span>
                            </span>
                          </div>
                          <div>
                            <div className={"registration-course-grid"} id={"card-grid-0"}>
                              <a className={"registration-course-card"} href={"/cursuri-de-limba-engleza-pentru-copii-de-4-11-ani/curs-de-limba-engleza-join-us-in-englishland/"}>
                                <div className={"registration-course-media"}>
                                  <ResponsivePhoto variant="card" src={getPageImage("/cursuri-de-limba-engleza-pentru-copii-de-4-11-ani/curs-de-limba-engleza-join-us-in-englishland/")} alt={"Curs de limba engleză - JOIN US IN ENGLISHLAND"} loading={"lazy"} decoding={"async"} />
                                </div>
                                <div className={"registration-course-body"}>
                                  <h3>
                                    {"Curs de limba engleză – "}<strong>{"JOIN US IN ENGLISHLAND"}</strong>
                                  </h3>
                                  <span className={"registration-course-action"}>
                                    {"Descoperă cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a className={"registration-course-card"} href={"/cursuri-de-limba-engleza-pentru-copii-de-12-19-ani/curs-de-limba-engleza-head-for-ketpet/"}>
                                <div className={"registration-course-media"}>
                                  <ResponsivePhoto variant="card" src={getPageImage("/cursuri-de-limba-engleza-pentru-copii-de-12-19-ani/curs-de-limba-engleza-head-for-ketpet/")} alt={"Curs de limba engleză Head For Key/Preliminary"} loading={"lazy"} decoding={"async"} />
                                </div>
                                <div className={"registration-course-body"}>
                                  <h3>
                                    {"Curs de limba engleză "}<strong>{"Head For Key/Preliminary"}</strong>
                                  </h3>
                                  <span className={"registration-course-action"}>
                                    {"Descoperă cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a className={"registration-course-card"} href={"/cursuri-de-limba-engleza-pentru-copii-de-12-19-ani/curs-de-limba-engleza-head-for-fce-cae-cpe/"}>
                                <div className={"registration-course-media"}>
                                  <ResponsivePhoto variant="card" src={getPageImage("/cursuri-de-limba-engleza-pentru-copii-de-12-19-ani/curs-de-limba-engleza-head-for-fce-cae-cpe/")} alt={"Curs de limba engleză HEAD FOR FCE/CAE/CPE"} loading={"lazy"} decoding={"async"} />
                                </div>
                                <div className={"registration-course-body"}>
                                  <h3>
                                    {"Curs de limba engleză "}<strong>{"HEAD FOR FCE/CAE/CPE"}</strong>
                                  </h3>
                                  <span className={"registration-course-action"}>
                                    {"Descoperă cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a className={"registration-course-card"} href={"/cursuri-de-limba-engleza-pentru-copii-de-12-19-ani/curs-de-limba-engleza-head-for-ielts/"}>
                                <div className={"registration-course-media"}>
                                  <ResponsivePhoto variant="card" src={getPageImage("/cursuri-de-limba-engleza-pentru-copii-de-12-19-ani/curs-de-limba-engleza-head-for-ielts/")} alt={"Curs de limba engleză HEAD FOR IELTS"} loading={"lazy"} decoding={"async"} />
                                </div>
                                <div className={"registration-course-body"}>
                                  <h3>
                                    {"Curs de limba engleză "}<strong>{"HEAD FOR IELTS"}</strong>
                                  </h3>
                                  <span className={"registration-course-action"}>
                                    {"Descoperă cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a className={"registration-course-card"} href={"/cursuri-de-limba-engleza-pentru-copii-de-12-19-ani/curs-de-limba-engleza-pentru-tineri-head-for-toefl/"}>
                                <div className={"registration-course-media"}>
                                  <ResponsivePhoto variant="card" src={getPageImage("/cursuri-de-limba-engleza-pentru-copii-de-12-19-ani/curs-de-limba-engleza-pentru-tineri-head-for-toefl/")} alt={"Curs de limba engleză TOEFL iBT®"} loading={"lazy"} decoding={"async"} />
                                </div>
                                <div className={"registration-course-body"}>
                                  <h3>
                                    {"Curs de limba engleză pentru tineri "}<strong>{"HEAD FOR TOEFL"}</strong>
                                  </h3>
                                  <span className={"registration-course-action"}>
                                    {"Descoperă cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a className={"registration-course-card"} href={"/cursuri-de-weekend-in-limba-engleza/curs-de-limba-engleza-style-up/"}>
                                <div className={"registration-course-media"}>
                                  <ResponsivePhoto variant="card" src={getPageImage("/cursuri-de-weekend-in-limba-engleza/curs-de-limba-engleza-style-up/")} alt={"Curs de creație în limba engleză STYLE UP!"} loading={"lazy"} decoding={"async"} />
                                </div>
                                <div className={"registration-course-body"}>
                                  <h3>
                                    {"Curs de creație în limba engleză "}<strong>{"Style Up!"}</strong>
                                  </h3>
                                  <span className={"registration-course-action"}>
                                    {"Descoperă cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a className={"registration-course-card"} href={"/cursuri-de-weekend-in-limba-engleza/curs-de-limba-engleza-act-out/"} hidden={true}>
                                <div className={"registration-course-media"}>
                                  <ResponsivePhoto variant="card" src={getPageImage("/cursuri-de-weekend-in-limba-engleza/curs-de-limba-engleza-act-out/")} alt={"Curs în limba engleză ACT OUT!"} loading={"lazy"} decoding={"async"} />
                                </div>
                                <div className={"registration-course-body"}>
                                  <h3>
                                    {"Curs în limba engleză "}<strong>{"Act Out!"}</strong>
                                  </h3>
                                  <span className={"registration-course-action"}>
                                    {"Descoperă cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a className={"registration-course-card"} href={"/cursuri-de-weekend-in-limba-engleza/curs-in-limba-engleza-speak-up/"} hidden={true}>
                                <div className={"registration-course-media"}>
                                  <ResponsivePhoto variant="card" src={getPageImage("/cursuri-de-weekend-in-limba-engleza/curs-in-limba-engleza-speak-up/")} alt={"Curs în limba engleză SPEAK UP!"} loading={"lazy"} decoding={"async"} />
                                </div>
                                <div className={"registration-course-body"}>
                                  <h3>
                                    {"Curs în limba engleză "}<strong>{"Speak Up!"}</strong>
                                  </h3>
                                  <span className={"registration-course-action"}>
                                    {"Descoperă cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a className={"registration-course-card"} href={"/alte-cursuri-pentru-copii/cursuri-de-limba-germana-pentru-copii-si-adolescenti/"} hidden={true}>
                                <div className={"registration-course-media"}>
                                  <ResponsivePhoto variant="card" src={getPageImage("/alte-cursuri-pentru-copii/cursuri-de-limba-germana-pentru-copii-si-adolescenti/")} alt={"Cursuri de limba germană pentru copii și adolescenți"} loading={"lazy"} decoding={"async"} />
                                </div>
                                <div className={"registration-course-body"}>
                                  <h3>
                                    {"Cursuri de limba germană pentru copii și adolescenți"}
                                  </h3>
                                  <span className={"registration-course-action"}>
                                    {"Descoperă cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a className={"registration-course-card"} href={"/alte-cursuri-pentru-copii/cursuri-de-limba-spaniola-pentru-copii/"} hidden={true}>
                                <div className={"registration-course-media"}>
                                  <ResponsivePhoto variant="card" src={getPageImage("/alte-cursuri-pentru-copii/cursuri-de-limba-spaniola-pentru-copii/")} alt={"Cursuri de limba spaniolă pentru copii"} loading={"lazy"} decoding={"async"} />
                                </div>
                                <div className={"registration-course-body"}>
                                  <h3>
                                    {"Cursuri de limba spaniolă pentru copii"}
                                  </h3>
                                  <span className={"registration-course-action"}>
                                    {"Descoperă cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a className={"registration-course-card"} href={"/alte-cursuri-pentru-copii/cursuri-de-dezvoltare-personala-copii/cursuri-de-teatru-pentru-copii/"} hidden={true}>
                                <div className={"registration-course-media"}>
                                  <ResponsivePhoto variant="card" src={getPageImage("/alte-cursuri-pentru-copii/cursuri-de-dezvoltare-personala-copii/cursuri-de-teatru-pentru-copii/")} alt={"Teatru pentru copii - Cursuri actorie Pro Erudio"} loading={"lazy"} decoding={"async"} />
                                </div>
                                <div className={"registration-course-body"}>
                                  <h3>
                                    {"Cursuri de teatru pentru copii – Cursuri actorie Pro Erudio"}
                                  </h3>
                                  <span className={"registration-course-action"}>
                                    {"Descoperă cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a className={"registration-course-card"} href={"/alte-cursuri-pentru-copii/cursuri-de-dezvoltare-personala-copii/cursuri-de-sah-pentru-copii/"} hidden={true}>
                                <div className={"registration-course-media"}>
                                  <ResponsivePhoto variant="card" src={getPageImage("/alte-cursuri-pentru-copii/cursuri-de-dezvoltare-personala-copii/cursuri-de-sah-pentru-copii/")} alt={"Cursuri de șah pentru copii"} loading={"lazy"} decoding={"async"} />
                                </div>
                                <div className={"registration-course-body"}>
                                  <h3>
                                    {"Cursuri de șah pentru copii"}
                                  </h3>
                                  <span className={"registration-course-action"}>
                                    {"Descoperă cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a className={"registration-course-card"} href={"/cursuri-de-limba-engleza-pentru-copii-de-4-11-ani/curs-de-limba-engleza-join-us-for-english/"} hidden={true}>
                                <div className={"registration-course-media"}>
                                  <ResponsivePhoto variant="card" src={getPageImage("/cursuri-de-limba-engleza-pentru-copii-de-4-11-ani/curs-de-limba-engleza-join-us-for-english/")} alt={"Curs de limba engleză JOIN US FOR ENGLISH"} loading={"lazy"} decoding={"async"} />
                                </div>
                                <div className={"registration-course-body"}>
                                  <h3>
                                    {"Curs de limba engleză – "}<strong>{"JOIN US FOR ENGLISH"}</strong>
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
                              <button type={"button"} className={"grid-more-button"} aria-controls={"card-grid-0"} aria-expanded={"false"} data-expand-card-grid={"true"}>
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
