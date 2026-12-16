import { CardBackgroundPhoto, ResponsivePhoto } from '@/components/ResponsivePhoto';
import { getPageImage as getContentPageImage } from '@/lib/page-images';
import { ContentHeading, ArticleIntroduction } from '@/components/ContentPresentation';
import { Languages as ContentLanguagesIcon, UsersRound as ContentUsersRoundIcon, Theater as ContentTheaterIcon, Info as ContentInfoIcon } from 'lucide-react';
import CourseDetailsCard from '@/components/CourseDetailsCard';
import { getPageImage } from "@/lib/page-images";
import ContentPageLayout from '@/components/ContentPageLayout';
import image0 from "@/assets/about-classroom.jpg";

export default function Page() {
  return <ContentPageLayout bodyClass="detail-page-body bg-muted/35 py-16 md:py-24" hero={
    <section className={"desktop-page-hero page-hero relative isolate overflow-hidden bg-foreground text-background"}>
      <ResponsivePhoto variant="hero" src={"/media/3b421986f520a347f2d8.webp"} srcSet={`${import.meta.env.BASE_URL}media/685b56e56b5ad953225a.webp 640w, ${import.meta.env.BASE_URL}media/3b421986f520a347f2d8.webp 870w`} sizes="100vw" alt={""} className={"absolute inset-0 h-full w-full object-cover"} />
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
          {"Curs în limba engleză "}<strong>{"Act Out!"}</strong>
        </h1>
      </div>
    </section>
  }>
    <article className="page-content min-w-0 rounded-2xl border bg-card p-6 shadow-sm md:p-10 structured-content content-theme-purple">
      <section className={"mobile-page-intro mobile-page-intro-no-image"} aria-label={"Curs în limba engleză Act Out!"}>
        <h1>
          {"Curs în limba engleză "}<strong>{"Act Out!"}</strong>
        </h1>
      </section>
      <div>
        <div itemProp={"mainContentOfPage"}>
          <div data-id={"246"}></div>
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
                                <img loading="lazy" decoding={"async"} alt={"Curs în limba engleză ACT OUT!"} title={"Curs în limba engleză ACT OUT!"} srcSet={"/media/3b421986f520a347f2d8.webp 870w, /media/dd3d3042a7d76f14057f.webp 300w, /media/3d4a9271fdaa5ff9006a.webp 768w, /media/468f357afaf0cccb0d68.webp 260w, /media/2753d111bf28f0cbac1b.webp 50w, /media/3e2f7ab71aebb1d5d129.webp 144w"} sizes={"(max-width:767px) 480px, (max-width:870px) 100vw, 870px"} src={"/media/3b421986f520a347f2d8.webp"} />
                              </div>
                            </figure>
                          </div>
                          <div>
                            <div>
                              <ContentHeading as="h2" icon={ContentLanguagesIcon}>
                                {"Curs în limba engleză"}
                                <span>
                                  <strong>{"ACT OUT!"}</strong>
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
                              <ContentHeading as="h3" data-heading-style="h5" icon={ContentTheaterIcon}>
                                <strong>
                                  {"Varianta pentru 8–10 ani"}
                                </strong>
                              </ContentHeading>
                              <ArticleIntroduction title={"Curs în limba engleză Act Out!"} label={"Teatru și expresivitate"} icon={ContentTheaterIcon}><p>
                                {"Poeziile și cântecelele englezești clasice pentru copii (celebrele nursery rhymes și chants) îi vor ajuta pe copiii dumneavoastră să învețe primele cuvinte și noțiuni în limba engleză într-un mod plăcut. Elementul nou constă în "}
                                <strong>
                                  {"dramatizarea textelor"}
                                </strong>
                                {", fiecare poezie fiind transpusă de grupul de copii în scurte scenete jucate chiar de ei."}
                              </p></ArticleIntroduction>
                              <p>
                                {"Astfel, prin "}
                                <strong>
                                  {"interacțiune cu ceilalți"}
                                </strong>
                                {", fiecare copil se va simți mereu implicat și, pe lângă cunoștințele de limba engleză acumulate într-un mod plăcut, va învăța elemente de bază din cultura britanică. Copiii se vor simți implicați în procesul creării unei piese ce va include fond muzical, pași de dans, poziție pe scenă, ritm al recitării, ton și expresivitate etc."}
                              </p>
                              <p>
                                {"Iar dumneavoastră, dragi părinți, îi veți putea admira pe micii actori și regizori în liniștea de acasă fiindcă la sfârșitul fiecărui modul veți primi "}
                                <strong>
                                  {"o înregistrare cu “opera” lor."}
                                </strong>
                              </p>
                              <ContentHeading as="h3" data-heading-style="h5" icon={ContentTheaterIcon}>
                                {"Varianta pentru 10–12 ani"}
                              </ContentHeading>
                              <p>
                                {"Cursul de artă dramatică în limba engleză „Act Out!” se adresează grupelor de copii cu vârste între 10 și 14 ani și folosește imaginația copiilor pentru a pune în scenă scurte "}
                                <strong>
                                  {"piese dramatice de inspirație proprie"}
                                </strong>
                                {", rezultatul muncii în echipă sau rescrieri ale unor materiale clasice. Scopul acestui curs este pe de o parte să dezvolte "}
                                <strong>
                                  {"abilitățile de interacțiune"}
                                </strong>
                                {" în limba engleză (copiii vor fi motivați în diverse feluri să folosească cu precădere sau chiar exclusiv, la vârste mai mari, limba engleză în timpul cursului), iar pe de altă parte să îmbunătățească "}
                                <strong>
                                  {"abilitățile de lucru în echipă"}
                                </strong>
                                {" – copiii vor lucra împreună pentru un scop comun folosind toate resursele proprii de creație (pentru scenariu, regie și chiar decor), memorie și cunoștințe de limba engleză. Dați copiilor dumneavoastră șansa de a rosti primele lor cuvinte “pe scenă” în limba engleză."}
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
                                  <div>
                                    <span></span>
                                  </div>
                                  <CourseDetailsCard
  heading={<><h2>
                                        <strong>{"ACT OUT!"}</strong>
                                      </h2></>}
  category={<><p>
                                        <big>
                                          {"CURS DE WEEKEND ÎN LIMBA ENGLEZĂ"}
                                        </big>
                                      </p></>}
  image={{ src: getContentPageImage("/cursuri-de-weekend-in-limba-engleza/curs-de-limba-engleza-act-out/") }}
  fallbackPhoto={<div className={"course-details-photo"} style={{"backgroundImage": "url(\"" + image0 + "\")"}}>
                                        <img loading="lazy" decoding={"async"} alt={"Curs în limba engleză ACT OUT!"} src={"/media/287f0cbf1bb5ed0f4b67.webp"} />
                                      </div>}
  tariff={{ kind: 'standard', price: {"amount":"400","currency":"Lei","unit":"modul"} }}
  facts={<>
                                      <span>
                                        <p></p>
                                        <ul className="course-facts-list">
                                          <li className={"course-fact"}>
                                            <span className={"course-fact-icon"}>
                                              <svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                                                <rect x={"3"} y={"5"} width={"18"} height={"16"} rx={"3"}></rect>
                                                <path d={"M7 3v4m10-4v4M3 11h18"}></path>
                                              </svg>
                                            </span>
                                            <strong>
                                              {"Un modul cuprinde 4 ședințe"}
                                            </strong>
                                          </li>

                                          <li className={"course-fact"}>
                                            <span className={"course-fact-icon"}>
                                              <svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                                                <circle cx={"12"} cy={"12"} r={"9"}></circle>
                                                <path d={"M12 7v5l3 2"}></path>
                                              </svg>
                                            </span>
                                            <strong>
                                              {"Durată: "}
                                            </strong>
                                            {"4 săptămâni"}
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
                                            {" 4 – 10 copii"}
                                          </li>
                                          <li className={"course-fact"}>
                                            <span className={"course-fact-icon"}>
                                              <svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                                                <circle cx={"9"} cy={"8"} r={"3"}></circle>
                                                <path d={"M3 21v-3a6 6 0 0 1 12 0v3m1-16a3 3 0 0 1 0 6m3 10v-3a6 6 0 0 0-2-4"}></path>
                                              </svg>
                                            </span>
                                            <strong>
                                              {"Vârsta recomandată: "}
                                            </strong>
                                            {" 5–14 ani"}
                                          </li>
                                        </ul>
                                        <p></p>
                                      </span>
                                    </>}
  action={<>
                                      <a href={"/inscriere-cursuri-pro-erudio/"} title={"Înscrie-te la acest curs"} className={"course-enroll-button"}>
                                        <span>
                                          {"Înscrie-te la acest curs"}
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
                              <ContentHeading as="h3" icon={ContentTheaterIcon}>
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
                              <a href={"/cursuri-de-weekend-in-limba-engleza/curs-in-limba-engleza-speak-up/"} className={"related-content-card"}>
                                <div className="related-content-media isolate">
                                  <CardBackgroundPhoto src={getPageImage("/cursuri-de-weekend-in-limba-engleza/curs-in-limba-engleza-speak-up/")} />
                                  <h3>
                                    {"Curs în limba engleză "}<strong>{"Speak Up!"}</strong>
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Cursuri Pro Erudio"}
                                  </span>
                                  <p>{"Află cum cursanții învață să își organizeze ideile și să se exprime liber și convingător în fața unui public."}</p>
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
