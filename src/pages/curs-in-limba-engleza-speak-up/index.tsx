import { CardBackgroundPhoto, ResponsivePhoto } from '@/components/ResponsivePhoto';
import { getPageImage as getContentPageImage } from '@/lib/page-images';
import { ContentHeading, ArticleIntroduction } from '@/components/ContentPresentation';
import { Languages as ContentLanguagesIcon, UsersRound as ContentUsersRoundIcon, MessageCircle as ContentMessageCircleIcon, Info as ContentInfoIcon } from 'lucide-react';
import CourseDetailsCard from '@/components/CourseDetailsCard';
import { getPageImage } from "@/lib/page-images";
import ContentPageLayout from '@/components/ContentPageLayout';
import image0 from "@/assets/about-classroom.jpg";

export default function Page() {
  return <ContentPageLayout bodyClass="detail-page-body bg-muted/35 py-16 md:py-24" hero={
    <section className={"desktop-page-hero page-hero relative isolate overflow-hidden bg-foreground text-background"}>
      <ResponsivePhoto variant="hero" src={"/media/8fae9139650e517c609b.webp"} srcSet={`${import.meta.env.BASE_URL}media/96a1c6c925827ba3f850.webp 640w, ${import.meta.env.BASE_URL}media/8fae9139650e517c609b.webp 870w`} sizes="100vw" alt={""} className={"absolute inset-0 h-full w-full object-cover"} />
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
          {"Curs în limba engleză "}<strong>{"Speak Up!"}</strong>
        </h1>
      </div>
    </section>
  }>
    <article className="page-content min-w-0 rounded-2xl border bg-card p-6 shadow-sm md:p-10 structured-content content-theme-teal">
      <section className={"mobile-page-intro mobile-page-intro-no-image"} aria-label={"Curs în limba engleză Speak Up!"}>
        <h1>
          {"Curs în limba engleză "}<strong>{"Speak Up!"}</strong>
        </h1>
      </section>
      <div>
        <div itemProp={"mainContentOfPage"}>
          <div data-id={"263"}></div>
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
                                <img loading="lazy" decoding={"async"} alt={"Curs în limba engleză SPEAK UP!"} title={"Curs-de-weekend-in-limba-engleza-SPEAK-UP-"} srcSet={"/media/8fae9139650e517c609b.webp 870w, /media/8ced7b49fe83a5b6b296.webp 300w, /media/e85c0831496019d98a2d.webp 768w, /media/617bb4bce014d5e278da.webp 260w, /media/8a9d74ec98f9afcdb2b7.webp 50w, /media/1ac90a4baeb8b873eca4.webp 144w"} sizes={"(max-width:767px) 480px, (max-width:870px) 100vw, 870px"} src={"/media/8fae9139650e517c609b.webp"} />
                              </div>
                            </figure>
                          </div>
                          <div>
                            <div>
                              <ContentHeading as="h2" icon={ContentLanguagesIcon}>
                                {"Curs în limba engleză"}
                                <span>
                                  <strong>{"SPEAK UP!"}</strong>
                                </span>
                              </ContentHeading>
                            </div>
                          </div>
                          <div>
                            <div>
                              <div data-href={"https://www.facebook.com/proerudio"} data-layout={"standard"} data-action={"like"} data-show-faces={"false"} data-share={"false"}></div>
                            </div>
                          </div>
                          <div>
                            <div>
                              <ContentHeading as="p" data-heading-style="h5" icon={ContentUsersRoundIcon}>
                                <span>
                                  {"Cursuri de weekend pentru copii."}
                                </span>
                              </ContentHeading>
                              <ArticleIntroduction title={"Curs în limba engleză Speak Up!"} label={"Conversație în limba engleză"} icon={ContentMessageCircleIcon}><p>{"La Speak Up!, copiii exersează exprimarea în limba engleză în fața unui public."}</p></ArticleIntroduction>
<p>
                                {"Toată lumea înțelege în zilele noastre nevoia de a te exprima liber, coerent și într-un mod persuasiv în fața unui public. Majoritatea adulților găsesc această activitate deosebit de dificilă și regretă lipsa de oportunități pentru dezvoltarea acestor aptitudini în sistemul educațional în care s-au format."}
                                <br />
                                {"\nDe asemenea, majoritatea consideră că "}
                                <strong>
                                  {"aptitudinile oratorice"}
                                </strong>
                                {" reprezintă un avantaj social (cât este de important cum să ții un toast la un eveniment!!!) și profesional (o prezentare bine făcută valorează uneori cât un contract deja semnat)."}
                              </p>
                              <p>
                                {"Cursul pe care vi-l propunem este o inițiere în arta retoricii fiindcă nu este niciodată prea devreme să înveți cum "}
                                <strong>
                                  {"să-ți argumentezi propriul punct de vedere"}
                                </strong>
                                {", cum "}
                                <strong>
                                  {"să-ți organizezi un discurs"}
                                </strong>
                                {", cum "}
                                <strong>
                                  {"să improvizezi pe o temă dată"}
                                </strong>
                                {", cum "}
                                <strong>
                                  {"să iei un interviu"}
                                </strong>
                                {" și "}
                                <strong>
                                  {"să răspunzi la întrebări incomode"}
                                </strong>
                                {" fără să clipești."}
                              </p>
                              <p>{"Evaluarea va consta într-o probă filmată care poate fi o dezbatere, un discurs sau un interviu. Vor fi în mod deosebit apreciate evoluțiile convingătoare, cu gestică și mimică potrivite contextului și argumente bine alese."}</p>
                              <p>
                                {"Iar dumneavoastră, dragi părinți, veți avea ocazia (evaluarea la sfârșitul modulului va fi filmată) să vă admirați copiii vorbind în limba engleză pentru a îndeplini o sarcină de lucru bazată pe comunicare."}
                                <br />
                                {"\nNu e ușor, dar face parte din e"}
                                <strong>
                                  {"ducația pentru viață"}
                                </strong>
                                {" și e bine să începem devreme."}
                              </p>
                            </div>
                          </div>
                          <div>
                            <div>
                              <div>
                                <div>
                                  <div>
                                    <div>
                                      <ContentHeading as="h3" data-heading-style="h4" icon={ContentInfoIcon}>
                                        {"Detalii organizatorice:"}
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
                                  <CourseDetailsCard
  heading={<><h2>
                                        <strong>{"SPEAK UP!"}</strong>
                                      </h2></>}
  category={<><p>
                                        <big>
                                          {"CURS DE WEEK-END ÎN LIMBA ENGLEZĂ"}
                                        </big>
                                      </p></>}
  image={{ src: getContentPageImage("/cursuri-de-weekend-in-limba-engleza/curs-in-limba-engleza-speak-up/") }}
  fallbackPhoto={<div className={"course-details-photo"} style={{"backgroundImage": "url(\"" + image0 + "\")"}}>
                                        <img loading="lazy" decoding={"async"} alt={"Curs în limba engleză SPEAK UP!"} src={"/media/650261bfe0fee1d0378f.webp"} />
                                      </div>}
  tariff={{ kind: 'standard', price: {"amount":"400","currency":"Lei","unit":"modul"} }}
  facts={<>
                                      <span>
                                        <ul className="course-facts-list">
                                          <li className={"course-fact"}>
                                            <span className={"course-fact-icon"}>
                                              <svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                                                <rect x={"3"} y={"5"} width={"18"} height={"16"} rx={"3"}></rect>
                                                <path d={"M7 3v4m10-4v4M3 11h18"}></path>
                                              </svg>
                                            </span>
                                            <strong>
                                              {"Un modul cuprinde 6 cursuri, 90 de minute/curs"}
                                            </strong>
                                          </li>

                                          <li className={"course-fact"}>
                                            <span className={"course-fact-icon"}>
                                              <svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                                                <circle cx={"9"} cy={"8"} r={"3"}></circle>
                                                <path d={"M3 21v-3a6 6 0 0 1 12 0v3m1-16a3 3 0 0 1 0 6m3 10v-3a6 6 0 0 0-2-4"}></path>
                                              </svg>
                                            </span>
                                            <strong>
                                              {"Participanți: "}
                                            </strong>
                                            {"grupe de 4 – 10 copii"}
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
                                      </span>
                                    </>}
  action={<>
                                      <a href={"/inscriere-cursuri-pro-erudio/"} title={"Inscrie-te la acest curs"} className={"course-enroll-button"}>
                                        <span>
                                          {"Inscrie-te la acest curs"}
                                        </span>
                                      </a>
                                    </>}
/>
                                  <div>
                                    <div>
                                      <div data-href={"https://www.facebook.com/proerudio"} data-layout={"standard"} data-action={"like"} data-show-faces={"true"} data-share={"false"}></div>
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
                              <ContentHeading as="h3" icon={ContentMessageCircleIcon}>
                                {"Alte cursuri de weekend:"}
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
                            <div className={"related-content-grid"}>
                              <a href={"/cursuri-de-weekend-in-limba-engleza/curs-de-limba-engleza-style-up/"} className={"related-content-card"}>
                                <div className="related-content-media isolate">
                                  <CardBackgroundPhoto src={getPageImage("/cursuri-de-weekend-in-limba-engleza/curs-de-limba-engleza-style-up/")} />
                                  <h3>
                                    {"Curs de creație în limba engleză "}<strong>{"Style Up!"}</strong>
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Cursuri Pro Erudio"}
                                  </span>
                                  <p>{"Îmbină tehnici, materiale și resurse creative cu exersarea limbii engleze, în cadrul unui curs de creație prin proiecte."}</p>
                                  <span className={"related-content-action"}>
                                    {"Vezi cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a href={"/cursuri-de-weekend-in-limba-engleza/curs-de-limba-engleza-act-out/"} className={"related-content-card"}>
                                <div className="related-content-media isolate">
                                  <CardBackgroundPhoto src={getPageImage("/cursuri-de-weekend-in-limba-engleza/curs-de-limba-engleza-act-out/")} />
                                  <h3>
                                    {"Curs în limba engleză "}<strong>{"Act Out!"}</strong>
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Cursuri Pro Erudio"}
                                  </span>
                                  <p>{"Copiii descoperă primele cuvinte în engleză prin poezii, cântece și activități de interpretare."}</p>
                                  <span className={"related-content-action"}>
                                    {"Vezi cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a href={"/cursuri-de-weekend-in-limba-engleza/cursuri-interactive-de-conversatie-cu-profesori-internationali/"} className={"related-content-card"}>
                                <div className="related-content-media isolate">
                                  <CardBackgroundPhoto src={getPageImage("/cursuri-de-weekend-in-limba-engleza/cursuri-interactive-de-conversatie-cu-profesori-internationali/")} />
                                  <h3>
                                    {"Cursuri interactive/de conversație cu profesori internaționali"}
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Cursuri Pro Erudio"}
                                  </span>
                                  <p>{"Citește despre cursurile interactive cu profesori internaționali, în care cursanții exersează engleza prin conversație."}</p>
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
